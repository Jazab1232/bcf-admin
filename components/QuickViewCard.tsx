import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Mail, Phone, Smartphone, X } from "lucide-react";
import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import NotificationDialog from "./NotificationDialog";

interface AgentData {
    profileImage: string;
    name: string;
    company: string;
    address: string;
    email: string;
    mobile: string;
    office: string;
    notes: string;
    activity?: string;
}

interface ListingStats {
    photos: number;
    tours: number;
    visitors: number;
    imageViews: number;
}

interface ListingData {
    profileImage: string;
    name: string;
    company: string;
    address: string;
    price: number;
    bedrooms: number;
    bathrooms: number;
    sqft: number;
    year: number;
    parking: string;
    propertyType: string;
    lotSize: string;
    status: string;
    stats: ListingStats;
    activity?: string;
}

interface AdminData {
    profileImage: string,
    name: string;
    role: string;
    address: string;
    email: string;
    phoneNumber: string;
    cellPhone: string;
    access: string;
}
interface NotificationData {
    name: string;
    O_id: string;
    address: string;
    email: string;
    mobile: string;
    office: string;
    P_vendor: string;
    P_appointment_date: string;
    P_appointment_time: string;
    P_price: string;
    H_vendor: string;
    H_appointment_date: string;
    H_appointment_time: string;
    H_price: string;
    total: string;

}
const typeToLabelMap: Record<QuickViewCardProps["type"], string> = {
    agent: "Agent Quick View",
    admin: "Admin Quick View",
    listing: "Listing Quick View",
    notification: "Notification Quick View",
};
type QuickViewCardProps =
    | { type: "agent"; data: AgentData; onClose?: () => void }
    | { type: "listing"; data: ListingData; onClose?: () => void }
    | { type: "admin"; data: AdminData; onClose?: () => void }
    | { type: "notification"; data: NotificationData; onClose?: () => void };

export default function QuickViewCard({ type, data, onClose }: QuickViewCardProps) {
    //const isAgent = type === "agent";
    const [showDialog, setShowDialog] = useState(false);
    return (
        <>
        <Card style={{ minHeight: 'calc(100vh - 80px)' }} className="w-full sm:w-[405px]  flex flex-col justify-between  font-alexandria p-4 border-[1px] border-[#BBBBBB] rounded-none space-y-4 absolute top-[80px] right-0 z-50 bg-[#EEEEEE]">
            <CardContent className="flex flex-col gap-[12px] p-0">
                <div className="flex justify-between items-center mb-2">
                    <h2 className="text-[24px] font-[400] text-[#666666] leading-8">
                        {typeToLabelMap[type]}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                

                {/* Profile Info */}
                
                <div className={`grid grid-cols-[auto_1fr] ${type === "notification" ? "grid-rows-1" : "grid-rows-2"} gap-x-3 items-start`}>
                    
                    {(type === "agent" || type === "listing" || type === "admin" ) && (
                    <Avatar className="h-8 w-8 row-span-2">
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    )}
                    
                    <div className="text-[#4290E9] font-[400] text-[15px]">
                        {(type === "notification" ) && (
                            <div className="text-[24px] font-[400] text-[#666666]">Order Update </div>
                        )}
                        {(type === "notification" ) && (
                            <span className="text-[15px] font-[400] text-[#666666]">Contact: </span>
                        )}
                        {data.name}
                    </div>

                    {(type === "agent" || type === "listing") && (
                        <div className="text-[15px] font-[400] text-[#666666]">{data.company}</div>
                    )}
                    {type === "admin" && (
                        <div className="text-[15px] font-[400] text-[#666666]">{data.role}</div>
                    )}

                </div>


                {/* Details Section */}
                <div className="space-y-2 text-sm">
                    {(type === "notification" ) && (
                        <div className="flex items-center space-x-[18px] ">
                            <MapPin className="w-[24px] text-[#666666]" strokeWidth={1} />
                            <p className="hover:underline text-[15px] font-[400] text-[#4290E9] leading-[32px]">{data.O_id}</p>
                        </div>
                    )}
                    <div className="flex items-center space-x-[18px] ">
                        <MapPin className="w-[24px] text-[#666666]" strokeWidth={1} />
                        <p className="hover:underline text-[15px] font-[400] text-[#4290E9] leading-[32px]">{data.address}</p>
                    </div>

                    {type === "agent" && (
                        <div className="grid grid-cols-1 gap-y-[12px]">
                            <div className="flex items-center space-x-2">
                                <Mail className="w-[24px] text-[#666666]" strokeWidth={1} />
                                <span className="text-[15px] font-[400] text-[#4290E9] leading-[32px]">{data.email}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Smartphone className="w-[24px] text-[#666666]" strokeWidth={1} />
                                <span className="text-[15px] font-[400] text-[#666666] leading-[32px]">{data.mobile}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Phone className="w-[24px] text-[#666666]" strokeWidth={1} />
                                <span className="text-[15px] font-[400] text-[#666666] leading-[32px]">{data.office}</span>
                            </div>
                            <div className="text-[10px] text-[#8E8E8E] uppercase font-[700]">
                                Notes (Hidden from Agent)
                            </div>
                            <p className="text-[15px] font-[400] text-[#666666]">{data.notes}</p>
                        </div>
                    )}
                    {type === "listing" && (
                        <div>
                            <div className="grid grid-cols-3 gap-x-4 gap-y-[19px] text-[15px] font-[400] text-[#666666]">
                                <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Listing Price</span> ${data.price}</div>
                                <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Bedrooms</span> {data.bedrooms}</div>
                                <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Bathrooms</span> {data.bathrooms}</div>
                                <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Square Footage</span> {data.sqft}</div>
                                <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Year</span> {data.year}</div>
                                <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Parking Spots</span> {data.parking}</div>
                                <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Property Type</span> {data.propertyType}</div>
                                <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Lot Size</span> {data.lotSize}</div>
                                <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Property Status</span> {data.status}</div>
                            </div>

                            <p className="text-[10px] text-[#8E8E8E] font-[700] !mt-[44px]">Statistics</p>
                            <div className="grid grid-cols-4 gap-x-4 gap-y-1 text-[15px] font-[400] text-[#666666]">
                                <div className="flex flex-col-reverse items-center gap-[12px] text-center h-fit"><span>Photos Viewed</span> {data.stats.photos}</div>
                                <div className="flex flex-col-reverse items-center gap-[12px] text-center h-fit"><span>Tour Viewed</span> {data.stats.tours}</div>
                                <div className="flex flex-col-reverse items-center gap-[12px] text-center h-fit"><span>Total Visitors</span> {data.stats.visitors}</div>
                                <div className="flex flex-col-reverse items-center gap-[12px] text-center h-fit"><span>Visitor Image View</span> {data.stats.imageViews}</div>
                            </div>
                        </div>
                    )}
                    {type === "admin" && (
                        <div className="grid grid-cols-1 gap-y-[12px]">
                            <div className="flex items-center space-x-2">
                                <Mail className="w-[24px] text-[#666666]" strokeWidth={1} />
                                <span className="text-[15px] font-[400] text-[#4290E9] leading-[32px]">{data.email}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Smartphone className="w-[24px] text-[#666666]" strokeWidth={1} />
                                <span className="text-[15px] font-[400] text-[#666666] leading-[32px]">{data.cellPhone}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Phone className="w-[24px] text-[#666666]" strokeWidth={1} />
                                <span className="text-[15px] font-[400] text-[#666666] leading-[32px]">{data.phoneNumber}</span>
                            </div>
                        </div>
                    )}
                    {type === "notification" && (
                            <div className="grid grid-cols-1 gap-y-[12px]">
                                <div className="flex items-center space-x-[18px]">
                                    <Mail className="w-[24px] text-[#666666]" strokeWidth={1} />
                                    <span className="text-[15px] font-[400] text-[#4290E9] leading-[32px]">{data.email}</span>
                                </div>
                                <div className="flex items-center space-x-[18px]">
                                    <Smartphone className="w-[24px] text-[#666666]" strokeWidth={1} />
                                    <span className="text-[15px] font-[400] text-[#666666] leading-[32px]">{data.mobile}</span>
                                </div>
                                <div className="flex items-center space-x-[18px]">
                                    <Phone className="w-[24px] text-[#666666]" strokeWidth={1} />
                                    <span className="text-[15px] font-[400] text-[#666666] leading-[32px]">{data.office}</span>
                                </div>
                                <div className="text-[10px] text-[#8E8E8E] uppercase font-[700]">
                                   2D Floor plan
                                </div>
                                <p className="text-[15px] font-[400] text-[#666666]">Vender: <span className="text-[#4290E9]">{data.P_vendor}</span></p>
                                <p className="grid grid-cols-[auto_1fr] gap-x-2 text-[15px] font-[400] text-[#666666]">Appointment: <span>{data.P_appointment_date}<br/>{data.P_appointment_time}</span></p>
                                <p className="text-[15px] font-[400] text-[#666666]">Price: <span >{data.P_price}</span></p>
                                <div className="text-[10px] text-[#8E8E8E] uppercase font-[700]">
                                   HDR Photos (20)
                                </div>
                                <p className="text-[15px] font-[400] text-[#666666]">Vender: <span className="text-[#4290E9]">{data.H_vendor}</span></p>
                                <p className="grid grid-cols-[auto_1fr] gap-x-2 text-[15px] font-[400] text-[#666666]">Appointment: <span >{data.H_appointment_date}<br/>{data.H_appointment_time}</span></p>
                                <p className="text-[15px] font-[400] text-[#666666]">Price: <span >{data.H_price}</span></p>
                                <div className="text-[10px] text-[#8E8E8E] uppercase font-[700]">
                                  Total
                                </div>
                                <p className="text-[15px] font-[400] text-[#666666]">Price: <span >{data.total}</span></p>
                            </div>
                    )}

                </div>


                {(type === "agent" || type === "listing") && (
                    <div>
                        <div className="text-[10px] text-[#8E8E8E] uppercase font-[700]">Recent Activity
                        </div>
                        <p className="text-[15px] font-[400] text-[#666666]">{data.activity || "No records"}</p>
                    </div>

                )}
                {type === "admin" && (
                    <div>
                        <div className="text-[10px] text-[#8E8E8E] uppercase font-[700]">Access
                        </div>
                        <p className="text-[15px] font-[400] text-[#666666]">{data.access}</p>
                    </div>
                )}
                {/* Actions */}

            </CardContent>
            <CardFooter className="p-0 !mt-[40px]">
                <div className=" w-full flex justify-start gap-[10px] ">
                    {(type === "agent" || type === "listing" || type === "admin" ) && (
                        <Button className="bg-transparent border-[1px] border-[#4290E9] text-[#4290E9] rounded-none w-[132px] h-[32px] hover:text-[#fff]  hover:bg-[#4290E9]">Edit</Button>
                    )}
                    <Button
                    className="bg-[#4290E9] rounded-none text-white w-[132px] h-[32px] hover:bg-[#4290E9]"
                    onClick={() => setShowDialog(true)}
                    >
                    History
                    </Button>
                </div>
            </CardFooter>
        </Card>
        <NotificationDialog
            open={showDialog}
            setOpen={setShowDialog}
            onConfirm={() => {
                console.log("Confirmed");
                setShowDialog(false);
            }}
            showAgain={false}
            toggleShowAgain={() => {}}
        />
        </>
    );
}
