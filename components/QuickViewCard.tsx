import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { MapPin, Mail, Phone, Smartphone, X } from "lucide-react";
import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import NotificationDialog from "./NotificationDialog";
import Link from "next/link";
import { Listings } from "@/app/dashboard/listings/page";

interface AgentData {
    uuid?: string;
    first_name: string;
    company_name: string;
    last_name: string;
    payment_status: boolean
    email: string;
    created_at: string;
    notes: string;
    status?: boolean;
    permissions?: { id: number, name: string }[]
    roles?: { id: number, name: string }[],
    headquarter_address?: string
    primary_phone?: string;
    secondary_phone?: string;
    avatar_url?: string;
    activity?: string;
}


export interface AdminData {
    uuid?: string,
    full_name?: string;
    address?: string;
    email?: string;
    avatar_url?: string;
    primary_phone?: string;
    secondary_phone?: string;
    permissions?: { name: string }[];
    roles?: [{ id: string, name: string | undefined }];
    created_at: string;
    status?: boolean;
}
export interface SubAccountData {
    uuid?: string,
    full_name?: string;
    address?: string;
    email?: string;
    avatar_url?: string;
    primary_phone?: string;
    secondary_phone?: string;
    permissions?: { name: string }[];
    roles?: [{ id: string, name: string | undefined }];
    created_at: string;
    status?: boolean;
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
    avatar_url?: string;

}
const typeToLabelMap: Record<QuickViewCardProps["type"], string> = {
    agent: "Agent Quick View",
    admin: "Admin Quick View",
    listing: "Listing Quick View",
    notification: "Notification Quick View",
    subaccount: "Sub Account Quick View",
};
type QuickViewCardProps =
    | { type: "admin"; data: AdminData; onClose?: () => void }
    | { type: "agent"; data: AgentData; onClose?: () => void }
    | { type: "listing"; data: Listings; onClose?: () => void }
    | { type: "subaccount"; data: SubAccountData; onClose?: () => void }
    | { type: "notification"; data: NotificationData; onClose?: () => void };

export default function QuickViewCard({ type, data, onClose }: QuickViewCardProps) {
    //const isAgent = type === "agent";
    const [showDialog, setShowDialog] = useState(false);
    console.log('data', data);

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

                        {(type === "agent") && (
                            <Avatar className="h-8 w-8 row-span-2">
                                <AvatarImage src={data.avatar_url ? data.avatar_url : "https://github.com/shadcn.png"} />
                                <AvatarFallback>CN</AvatarFallback>
                            </Avatar>
                        )}
                        {/* {(type === "listing") && (
                            <Avatar className="h-8 w-8 row-span-2">
                                <AvatarImage src={data.avatar_url ? data.avatar_url : "https://github.com/shadcn.png"} />
                                <AvatarFallback>CN</AvatarFallback>
                            </Avatar>
                        )} */}
                        {(type === "admin") && (
                            <Avatar className="h-8 w-8 row-span-2">
                                <AvatarImage src={data.avatar_url ? data.avatar_url : "https://github.com/shadcn.png"} />
                                <AvatarFallback>CN</AvatarFallback>
                            </Avatar>
                        )}

                        <div className="text-[#4290E9] font-[400] text-[15px]">
                            {(type === "notification") && (
                                <div className="text-[24px] font-[400] text-[#666666]">Order Update </div>
                            )}
                            {(type === "notification") && (
                                <span className="text-[15px] font-[400] text-[#666666]">Contact: </span>
                            )}
                            {type === "admin" && (
                                <div className="text-[24px] font-[400] text-[#666666] font-alexandria">{(data as AdminData).full_name} </div>
                            )}
                            {type === "listing" && (
                                <div className="text-[24px] font-[400] text-[#666666] font-alexandria">{(data as Listings).full_name} </div>
                            )}
                            {type === "agent" && (
                                <div className="text-[24px] font-[400] text-[#666666] font-alexandria">{(data as AgentData).first_name} {(data as AgentData).last_name}</div>
                            )}

                        </div>

                        {/* {(type === "agent" || type === "listing") && (
                            <div className="text-[15px] font-[400] text-[#666666]">{data.company}</div>
                        )} */}
                        {(type === "agent") && (
                            <div className="text-[15px] font-[400] text-[#666666]">{data.company_name}</div>
                        )}
                        {type === "admin" && (
                            <div className="text-[15px] font-[400] text-[#666666]"> {type === "admin" && (data as AdminData).roles?.[0]?.name}</div>
                        )}

                    </div>


                    {/* Details Section */}
                    <div className="space-y-2 text-sm">
                        {(type === "notification") && (
                            <div className="flex items-center space-x-[18px] ">
                                <MapPin className="w-[24px] text-[#666666]" strokeWidth={1} />
                                <p className="hover:underline text-[15px] font-[400] text-[#4290E9] leading-[32px]">{data.O_id}</p>
                            </div>
                        )}

                        {(type === "admin" || type === "subaccount" || type === "listing" || type === "notification") && (
                            <div className="flex items-center space-x-[18px] ">
                                <MapPin className="w-[24px] text-[#666666]" strokeWidth={1} />
                                <p className="hover:underline text-[15px] font-[400] text-[#4290E9] leading-[32px]">
                                    {type === "admin" && (data as AdminData).address}
                                    {type === "subaccount" && (data as SubAccountData).address}
                                    {type === "listing" && (data as Listings).address}
                                    {type === "notification" && (data as NotificationData).address}
                                </p>
                            </div>
                        )}
                        {type === "agent" && (
                            <div className="flex items-center space-x-[18px] ">
                                <MapPin className="w-[24px] text-[#666666]" strokeWidth={1} />
                                <p className="hover:underline text-[15px] font-[400] text-[#4290E9] leading-[32px]">
                                    {(data as AgentData).headquarter_address || "N/A"}
                                </p>
                            </div>
                        )}

                        {type === "agent" && (
                            <div className="grid grid-cols-1 gap-y-[12px]">
                                <div className="flex items-center space-x-[18px]">
                                    <Mail className="w-[24px] text-[#666666]" strokeWidth={1} />
                                    <span className="text-[15px] font-[400] text-[#4290E9] leading-[32px]">{data.email}</span>
                                </div>
                                <div className="flex items-center space-x-[18px]">
                                    <Smartphone className="w-[24px] text-[#666666]" strokeWidth={1} />
                                    <span className="text-[15px] font-[400] text-[#666666] leading-[32px]">{data.primary_phone}</span>
                                </div>
                                <div className="flex items-center space-x-[18px]">
                                    <Phone className="w-[24px] text-[#666666]" strokeWidth={1} />
                                    <span className="text-[15px] font-[400] text-[#666666] leading-[32px]">{data.secondary_phone || "N/A"}</span>
                                </div>
                                <div className="text-[10px] text-[#8E8E8E] uppercase font-[700]">
                                    Notes (Hidden from Agent)
                                </div>
                                <p className="text-[15px] font-[400] text-[#666666]">{data.notes || "No Notes"}</p>
                            </div>
                        )}
                        {type === "listing" && (
                            <div>
                                <div className="grid grid-cols-3 gap-x-4 gap-y-[19px] text-[15px] font-[400] text-[#666666]">
                                    <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Listing Price</span> ${data?.listing_price}</div>
                                    <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Bedrooms</span> {data?.bedrooms}</div>
                                    <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Bathrooms</span> {data?.bathrooms}</div>
                                    <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Square Footage</span> {data?.square_footage}</div>
                                    <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Year</span> {data?.year_constructed}</div>
                                    <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Parking Spots</span> {data?.parking_spots}</div>
                                    <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Property Type</span> {data?.property_type}</div>
                                    <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Lot Size</span> {data?.lot_size}</div>
                                    <div className="flex flex-col items-start gap-[12px]"><span className="text-[10px] text-[#8E8E8E] font-[700]">Property Status</span> {data?.property_status}</div>
                                </div>

                                <p className="text-[10px] text-[#8E8E8E] font-[700] !mt-[44px]">Statistics</p>
                                <div className="grid grid-cols-4 gap-x-4 gap-y-1 text-[15px] font-[400] text-[#666666]">
                                    <div className="flex flex-col-reverse items-center gap-[12px] text-center h-fit"><span>Photos Viewed</span> {data?.stats?.photos}</div>
                                    <div className="flex flex-col-reverse items-center gap-[12px] text-center h-fit"><span>Tour Viewed</span> {data?.stats?.tours}</div>
                                    <div className="flex flex-col-reverse items-center gap-[12px] text-center h-fit"><span>Total Visitors</span> {data?.stats?.visitors}</div>
                                    <div className="flex flex-col-reverse items-center gap-[12px] text-center h-fit"><span>Visitor Image View</span> {data?.stats?.imageViews}</div>
                                </div>
                            </div>
                        )}
                        {type === "admin" && (
                            <div className="grid grid-cols-1 gap-y-[12px] ">
                                <div className="flex items-center space-x-[18px]">
                                    <Mail className="w-[24px] text-[#666666]" strokeWidth={1} />
                                    <span className="text-[15px] font-[400] text-[#4290E9] leading-[32px]">{data.email}</span>
                                </div>
                                <div className="flex items-center space-x-[18px]">
                                    <Smartphone className="w-[24px] text-[#666666]" strokeWidth={1} />
                                    <span className="text-[15px] font-[400] text-[#666666] leading-[32px]">{data.primary_phone}</span>
                                </div>
                                <div className="flex items-center space-x-[18px]">
                                    <Phone className="w-[24px] text-[#666666]" strokeWidth={1} />
                                    <span className="text-[15px] font-[400] text-[#666666] leading-[32px]">{data.secondary_phone || 'n/a'}</span>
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
                                <p className="grid grid-cols-[auto_1fr] gap-x-2 text-[15px] font-[400] text-[#666666]">Appointment: <span>{data.P_appointment_date}<br />{data.P_appointment_time}</span></p>
                                <p className="text-[15px] font-[400] text-[#666666]">Price: <span >{data.P_price}</span></p>
                                <div className="text-[10px] text-[#8E8E8E] uppercase font-[700]">
                                    HDR Photos (20)
                                </div>
                                <p className="text-[15px] font-[400] text-[#666666]">Vender: <span className="text-[#4290E9]">{data.H_vendor}</span></p>
                                <p className="grid grid-cols-[auto_1fr] gap-x-2 text-[15px] font-[400] text-[#666666]">Appointment: <span >{data.H_appointment_date}<br />{data.H_appointment_time}</span></p>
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
                            <p className="text-[15px] font-[400] text-[#666666]">
                                {
                                    data.permissions?.length === 7
                                        ? 'FULL'
                                        : data.permissions?.map((perm, index) => (
                                            <span key={index}>{perm.name}{index !== (data.permissions?.length ?? 0) - 1 && ', '}</span>
                                        ))
                                }
                            </p>
                        </div>
                    )}
                    {/* Actions */}

                </CardContent>
                <CardFooter className="p-0 !mt-[40px]">
                    <div className=" w-full flex justify-start gap-[10px] ">
                        {type === "agent" && (
                       <Link
                            href={`/dashboard/agents/create/${data.uuid}`}
                            className="bg-transparent border-[1px] flex justify-center items-center border-[#4290E9] text-[#4290E9] rounded-none w-[132px] h-[32px] hover:text-[#fff] hover:bg-[#4290E9]"
                        >
                            Edit
                        </Link>
                        )}
                        {type === "admin" && (
                        <Link
                            href={`/dashboard/admin/create/${data.uuid}`}
                            className="bg-transparent border-[1px] flex justify-center items-center border-[#4290E9] text-[#4290E9] rounded-none w-[132px] h-[32px] hover:text-[#fff] hover:bg-[#4290E9]"
                        >
                            Edit
                        </Link>
                        )}
                        {type === "listing" && (
                        <Link
                            href={`/dashboard/listings/create/${data.uuid}`}
                            className="bg-transparent border-[1px] flex justify-center items-center border-[#4290E9] text-[#4290E9] rounded-none w-[132px] h-[32px] hover:text-[#fff] hover:bg-[#4290E9]"
                        >
                            Edit
                        </Link>
                        )}
                        {/* <Button
                            className="bg-[#4290E9] rounded-none text-white w-[132px] h-[32px] hover:bg-[#4290E9]"
                            onClick={() => setShowDialog(true)}
                        >
                            History
                        </Button> */}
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
                toggleShowAgain={() => { }}
            />
        </>
    );
}
