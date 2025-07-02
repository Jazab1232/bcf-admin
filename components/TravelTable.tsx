import React, { useEffect, useState } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { addDays, format } from "date-fns"
import { DateRange } from "react-day-picker"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { DropDownArrow } from './Icons'
import { X } from 'lucide-react'
import { Card, CardContent, CardFooter } from './ui/card'
import { Input } from './ui/input'
import { GetOne } from '@/app/dashboard/vendors/vendors'
type Order = {
    id: number;
    uuid: string;
    property_address: string;
    property_location: string;
    vendor_address: string;
    vendor_location: string;
    appoint_time: string;
    est_time: string;
    distance: string;
    km_price: string;
    amount: string;
    order_status: 'Processing' | 'Pending' | 'Completed' | 'On Hold';
    payment_status: 'PAID' | 'UNPAID';
    created_at: string;
};
interface TravelTableProps {
    userId?: string;
}
const TravelTable: React.FC<TravelTableProps> = ({ userId }) => {
    const [vendorName, setVendorName] = useState<string>('');
    const [startPoint, setStartPoint] = useState<string>('');
    const [endPoint, setEndPoint] = useState<string>('');
    const [totalDistance, setTotalDistance] = useState<number | ''>("");
    const [paymentPerKm, setPaymentPerKm] = useState<number>(0);
    const [orderData, setOrderData] = useState<Order[]>([]);
    const [totalPayout, setTotalPayout] = useState<string>('');
    const [date, setDate] = React.useState<DateRange | undefined>({
        from: new Date(new Date().getFullYear(), 5, 1),
        to: addDays(new Date(new Date().getFullYear(), 6, 1), 10),
    });
    const filteredOrders = orderData.filter((order) => {
        if (!date?.from || !date?.to) return true;

        const orderDate = new Date(order.created_at);
        return orderDate >= date.from && orderDate <= date.to;
    });
    const totalDistance1 = filteredOrders.reduce((sum, order) => sum + parseFloat(order.distance), 0).toFixed(1);
    const totalCost = filteredOrders.reduce((sum, order) => sum + (parseFloat(order.distance) * paymentPerKm), 0).toFixed(2);
    const [selectedOrder, setSelectedOrder] = React.useState<Order | null>(null);
    const [showQuickView, setShowQuickView] = React.useState(false);
    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            console.log("Token not found.");
            return;
        }

        GetOne(token, userId || "")
            .then(data => {
                const vendor = data.data;
                if (vendor) {
                    setVendorName(vendor.first_name + " " + vendor.last_name);
                }

                if (vendor?.orders) {
                    setOrderData(vendor.orders);
                }

                if (vendor?.settings?.payment_per_km) {
                    setPaymentPerKm(vendor.settings.payment_per_km); // ✅ store payment_per_km
                }
            })
            .catch(err => console.log(err.message));
    }, [userId]);
    useEffect(() => {
        if (selectedOrder) {
            const totalDist = parseFloat(totalDistance1);
            const payout = (totalDist * paymentPerKm).toFixed(2);

            setStartPoint(selectedOrder.vendor_address);
            setEndPoint(selectedOrder.property_address);
            setTotalDistance(totalDist);
            setTotalPayout(payout);
        }
    }, [selectedOrder, totalDistance1, paymentPerKm]);
    console.log("orderData", orderData);
    console.log("date", selectedOrder);
    return (
        <div>
            <div className='w-full h-[66px] bg-[#E4E4E4] font-alexandria border-b border-[#BBBBBB] z-10 relative  flex justify-center px-[20px] items-center gap-[20px]'
            >
                <div className='flex flex-col h-[35px] w-[200px] items-center justify-start'>
                    <p className='text-[#7D7D7D] text-sm font-normal'>Est. Accumulative Distance</p>
                    <p className='text-[#6BAE41] text-[16px] font-[500]'>{totalDistance1} KM</p>
                </div>
                <div className='flex flex-col h-[35px] w-[200px] items-center justify-start'>
                    <p className='text-[#7D7D7D] text-sm font-normal'>Est. Travel Costs</p>
                    <p className='text-[#6BAE41] text-[16px] font-[500]'>${totalCost}</p>
                </div>
                <div className='flex items-center justify-between h-[35px] gap-[10px]'>
                    <p className='text-[#7D7D7D] text-sm font-normal'>Pay Periods</p>
                    <div className="grid gap-2 w-[260px] h-[42px]">
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    id="date"
                                    variant={"outline"}
                                    className={`w-full justify-between text-left font-normal text-[16px] border border-input bg-background shadow-sm h-9 px-[11px] py-2 text-[#7D7D7D] 
                                                ${!date ? 'text-muted-foreground' : ''} 
                                                hover:text-[#7D7D7D] focus:outline-none focus:ring-0`}
                                >
                                    <span>
                                        {date?.from ? (
                                            date.to ? (
                                                <>
                                                    {format(date.from, "LLL dd, y")} -{" "}
                                                    {format(date.to, "LLL dd, y")}
                                                </>
                                            ) : (
                                                format(date.from, "LLL dd, y")
                                            )
                                        ) : (
                                            <span>Pick a date</span>
                                        )}
                                    </span>
                                    <DropDownArrow />
                                </Button>

                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    initialFocus
                                    mode="range"
                                    defaultMonth={date?.from}
                                    selected={date}
                                    onSelect={setDate}
                                    numberOfMonths={1}
                                />
                            </PopoverContent>
                        </Popover>
                    </div>
                </div>
            </div>
            <div className="w-full relative">
                <Table className='font-alexandria px-0 overflow-x-auto border-b border-[#BBBBBB] whitespace-nowrap'>
                    <TableHeader >
                        <TableRow className='bg-[#E4E4E4] font-alexandria h-[54px] hover:bg-[#E4E4E4] border-b border-[#BBBBBB]'>
                            <TableHead className="text-[14px] font-[700] text-[#666666] pl-[20px]">ORDER</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#666666]">START POINT</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#666666]">END POINT</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#666666]">APPOINT.TIME</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#666666]">SERVICE DATE</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#666666]">EST.TIME</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#666666]">DISTANCE</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#666666]">${paymentPerKm}/KM</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredOrders.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={8} className="text-[14px] text-center font-[400] text-[#666666]">No History available for this range.</TableCell>
                            </TableRow>
                        ) : (
                            filteredOrders.map((orders, i) => (
                                <TableRow key={i}>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#4290E9] pl-[20px] cursor-pointer" onClick={() => {
                                        setSelectedOrder(orders);
                                        setShowQuickView(true);
                                    }}>{orders.id}</TableCell>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#7D7D7D]">{orders.vendor_address}</TableCell>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#7D7D7D] ">{orders.property_address}</TableCell>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#7D7D7D]">{orders.appoint_time}</TableCell>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#7D7D7D]">{orders.created_at
                                        ? new Date(orders.created_at).toLocaleDateString("en-US", {
                                            year: "numeric",
                                            month: "short",
                                            day: "2-digit",
                                        })
                                        : "N/A"}</TableCell>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#7D7D7D]">{orders.est_time}</TableCell>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#7D7D7D]">{orders.distance}</TableCell>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#7D7D7D]">
                                        ${(parseFloat(orders.distance) * paymentPerKm).toFixed(2)}
                                    </TableCell>
                                </TableRow>
                            ))
                        )}

                    </TableBody>
                </Table>

            </div>
            {showQuickView && selectedOrder && (
                <Card
                    className="w-full sidebar-scroll sm:w-[405px] h-[calc(100vh-80px)] overflow-y-auto flex flex-col justify-between font-alexandria p-4 border-[1px] border-[#BBBBBB] rounded-none absolute top-[80px] right-0 z-50 bg-[#EEEEEE]"
                >
                    <CardContent className="flex flex-col gap-[40px] p-0">
                        <div className="flex justify-between items-center mb-2">
                            <h2 className="text-[24px] font-[400] text-[#666666] leading-8">
                                Payout Quick View
                            </h2>
                            <button onClick={() => setShowQuickView(false)} className="text-gray-500 hover:text-gray-700">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className='flex flex-col gap-y-[16px]'>
                            <div>
                                <label htmlFor="" className='text-sm font-normal text-[#424242]'>Start Point</label>
                                <Input
                                    className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]'
                                    type="text"
                                    value={startPoint}
                                    onChange={(e) => setStartPoint(e.target.value)}
                                />
                            </div>
                            <div>
                                <label htmlFor="" className='text-sm font-normal text-[#424242]'>End Point</label>
                                <Input
                                    className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]'
                                    type="text"
                                    value={endPoint}
                                    onChange={(e) => setEndPoint(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className='flex flex-col gap-y-[18px]'>
                            <h2 className='text-[18px] font-semibold text-[#4290E9] uppercase'>Vendor Payout</h2>
                            <hr className='border-[#BBBBBB]' />
                            <p className='text-sm font-normal text-[#424242]'>Based on <span className='font-[700]'>${paymentPerKm}/km</span>. Records are saved under Billing, subject: ‘Commute Payout’</p>
                            <div className='flex items-center justify-center gap-x-[16px]'>
                                <div>
                                    <label htmlFor="" className='text-sm font-normal text-[#424242]'>Total Distance(km)</label>
                                    <Input
                                        id="totalPayout"
                                        type="number"
                                        min={0}
                                        inputMode="decimal"
                                        value={totalDistance === '' ? '' : totalDistance}
                                        onChange={(e) => {
                                            const value = e.target.value;

                                            if (value === '') {
                                                setTotalDistance('');
                                                return;
                                            }

                                            const numeric = Number(value);
                                            if (!isNaN(numeric) && numeric >= 0) {
                                                setTotalDistance(numeric);
                                            }
                                        }}
                                        className="h-[42px] w-full bg-[#EEEEEE] border text-[16px] border-[#BBBBBB] mt-[12px] appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="" className='text-sm font-normal text-[#424242]'>Total Payout</label>
                                    <Input
                                        className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]'
                                        type="text"
                                        value={totalPayout}
                                        onChange={(e) => setTotalPayout(e.target.value)}
                                    />
                                </div>

                            </div>
                            <div>
                                <label htmlFor="" className='text-sm font-normal text-[#424242]'>Pay Period</label>
                                <Input
                                    value={
                                        date?.from
                                            ? date.to
                                                ? `${format(date.from, "LLL dd, y")} - ${format(date.to, "LLL dd, y")}`
                                                : format(date.from, "LLL dd, y")
                                            : ""
                                    }
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        const [from, to] = value.split(" - ").map(dateStr => new Date(dateStr.trim()));
                                        setDate({ from, to });
                                    }}
                                    className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                            </div>
                            <p className='text-sm font-[700] text-[#424242]'>Vendor: {vendorName}</p>
                            <hr className='border-[#BBBBBB]' />
                        </div>
                    </CardContent>
                    <CardFooter className="p-0 !mt-[40px]">
                        <div className=" w-full flex justify-end gap-[10px] ">
                            <Button
                                className="bg-transparent border-[1px] rounded-[3px] flex justify-center bg-[#4290E9] items-center border-[#4290E9] text-[white]  w-[132px] h-[32px] hover:text-[#fff] hover:bg-[#4290E9]"
                            >
                                Save
                            </Button>
                        </div>
                    </CardFooter>
                </Card>
            )}

        </div >
    )
}

export default TravelTable