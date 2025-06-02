"use client";
import React from 'react'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import DropdownActions from '@/components/DropdownActions'
import QuickViewCard from '@/components/QuickViewCard';


const billings = [
    {
        id: "0001",
        createdby: "Kira Kiravarga",
        ServicesOrdered: "Standard Photos (20)",
        ServiceTime: "Mar 23  9:00 AM - 10:00 AM",
        total: "$1119.00",
        status: "UNPAID",
        added: "Mar 14, 2025",
    },
    {
        id: "0010",
        createdby: "Aidan Golding",
        ServicesOrdered: "Standard Photos (30)",
        ServiceTime: "Mar 23  9:00 AM - 10:00 AM",
        total: "$50.00",
        status: "UNPAID",
        added: "Mar 14, 2025",
    },
    {
        id: "0015",
        createdby: "Al Sorensen",
        ServicesOrdered: "Standard Photos (20)",
        ServiceTime: "Mar 23  9:00 AM - 10:00 AM",
        total: "$300.00",
        status: "Arrears",
        added: "Mar 14, 2025",
    },
    {
        id: "0022",
        createdby: "Janet Janetson",
        ServicesOrdered: "3D Floor Plans",
        ServiceTime: "Mar 23  9:00 AM - 10:00 AM",
        total: "$780.00",
        status: "PAID",
        added: "Mar 14, 2025",
    },
    {
        id: "0122",
        createdby: "Grayden Grayson",
        ServicesOrdered: "Commute Payout",
        ServiceTime: "Mar 23  9:00 AM - 10:00 AM",
        total: "$5000.00",
        status: "PAID",
        added: "Mar 14, 2025",
    },
    {
        id: "0125",
        createdby: "Test Agent",
        ServicesOrdered: "Standard Photos (30)",
        ServiceTime: "Mar 23  9:00 AM - 10:00 AM",
        total: "$230.00",
        status: "UNPAID",
        added: "Mar 14, 2025",
    },
    {
        id: "0001",
        createdby: "Kira Kiravarga",
        ServicesOrdered: "Standard Photos (30)",
        ServiceTime: "Mar 23  9:00 AM - 10:00 AM",
        total: "$780.00",
        status: "PAID",
        added: "Mar 14, 2025",
    },
]


const Page = () => {
    const [showCard, setShowCard] = React.useState(false);
    const [type, setType] = React.useState('');

    const handleQuickView = () => {
        setShowCard(true);
    };
    const options = [
        { label: "Edit", onClick: () => console.log("Edit clicked") },
        {
            label: "Quick View", onClick: () => {
                handleQuickView()
                setType("listing")
            }
        },
        {
            label: "Delete",
            onClick: () => console.log("Deleted!"),
            confirm: true,
        },
    ];

    return (
        <div>
            <div className='w-full h-[80px] bg-[#E4E4E4] font-alexandria  z-10 relative  flex justify-between px-[20px] items-center' style={{ boxShadow: "0px 4px 4px #0000001F" }}
            >
                <p className='text-[16px] md:text-[24px] font-[400]  text-[#4290E9]'>Billing (5)</p>
                <Button className='w-[110px] md:w-[143px] h-[35px] md:h-[44px] border-[1px] border-[#4290E9] bg-[#EEEEEE] text-[14px] md:text-[16px] font-[400] text-[#4290E9] flex gap-[5px] items-center hover:text-[#fff] hover:bg-[#4290E9]'>+ New Listing</Button>
            </div>
            <div className="w-full relative">
                <Table className='font-alexandria px-0 overflow-x-auto whitespace-nowrap'>
                    <TableHeader >
                        <TableRow className='bg-[#E4E4E4] font-alexandria h-[54px] hover:bg-[#E4E4E4]'>
                            <TableHead className="text-[14px] font-[700] text-[#7D7D7D] pl-[20px]">#</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#7D7D7D]">Created By</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#7D7D7D]">Services Ordered</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#7D7D7D]">Service Time</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#7D7D7D]">Total</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#7D7D7D] text-center">Status</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#7D7D7D]">Added</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {billings.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5}>No billings available.</TableCell>
                            </TableRow>
                        ) : (
                            billings.map((billing, i) => (
                                <TableRow key={i}>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#7D7D7D]">{billing.id}</TableCell>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#4290E9]">{billing.createdby}</TableCell>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#7D7D7D] ">{billing.ServicesOrdered}</TableCell>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#7D7D7D]">{billing.ServiceTime}</TableCell>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#7D7D7D]">{billing.total}</TableCell>
                                    <TableCell className="text-[10px] py-[19px] px-[20px] text-center font-[400] text-[#7D7D7D] ">
                                        <label
                                            className={`px-[7px] py-[1.5px] text-white rounded-[10px] leading-[100%] ${billing.status === "PAID" ? "!bg-[#6BAE41]" : billing.status === "UNPAID" ? "!bg-[#DC9600]" : billing.status === "Arrears" ? "!bg-[#E06D5E]" : "" }`}>
                                                {billing.status}
                                            </label>
                                    </TableCell>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#7D7D7D]">{billing.added}</TableCell>
                                </TableRow>
                            ))
                        )}

                    </TableBody>
                </Table>

                {showCard &&
                    (type === 'agent' ? (
                        <QuickViewCard
                            type="agent"
                            data={{
                                profileImage: "/kira.jpg",
                                name: "Kira Kiravarga",
                                company: "Kira Realtor Services",
                                address: "1254 Burrard Street",
                                email: "kirak@mail.com",
                                mobile: "604-778-1247",
                                office: "604-484-5585",
                                notes:
                                    "Top rated, pays on time, treat with extra care. Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
                                activity: "No records"
                            }}
                            onClose={() => setShowCard(false)}
                        />
                    ) : (
                        <QuickViewCard
                            type="listing"
                            data={{
                                profileImage: "/kira.jpg",
                                name: "Kira Kiravarga",
                                company: "Kira Realtor Services",
                                address: "1254 Burrard Street",
                                price: 749650000,
                                bedrooms: 3,
                                bathrooms: 2.5,
                                sqft: 2.5,
                                year: 2020,
                                parking: '3',
                                propertyType: "Detached Home",
                                lotSize: '0',
                                status: "Just Listed",
                                stats: { photos: 0, tours: 0, visitors: 0, imageViews: 0 },
                                activity: "No records"
                            }}
                            onClose={() => setShowCard(false)}
                        />
                    ))
                }


            </div>
        </div >
    )
}

export default Page