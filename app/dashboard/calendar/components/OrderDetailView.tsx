'use client'
import React, { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Order } from "../../orders/page";
import AppointmentTab from "./AppointmentTab";
import SquareFootage from "./SquareFootage";
import HistoryTab from "./HistoryTab";
import EditAppointmentTab from "./EditAppointmentTab";
import EditSquareFootage from "./EditSquareFootage";
import { Agent } from "@/components/AgentTable";

interface OrderDetailViewProps {
    open: boolean;
    onClose: () => void;
    orderId: string
    orderData: Order[]
    serviceId: number;
    agentData: Agent[]
}


export default function OrderDetailView({ open, onClose, orderId, serviceId, orderData, agentData }: OrderDetailViewProps) {
    const [activeTab, setActiveTab] = useState<'appointment' | 'square_footage' | 'history'>('appointment');
    const [isEdit, setIsEdit] = useState(false);

    const currentOrder = orderData.find((order) => {
        return order.uuid == orderId
    })


    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-3xl px-[10px] h-[90vh] [&>button]:hidden font-alexandria font-[400] overflow-x-auto">
                <DialogHeader>
                    <div className="flex justify-between items-center">
                        <DialogTitle className="text-[#4290E9] text-[24px] font-alexandria font-[400]">{currentOrder?.property_address}, {currentOrder?.property_location}&nbsp;&nbsp;&nbsp;›&nbsp;&nbsp;&nbsp;Order #{currentOrder?.id}</DialogTitle>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                                onClose()
                                setIsEdit(false)
                            }}
                            className="hover:bg-transparent text-gray-500 hover:text-black"
                        >
                            <X className="h-5 w-5" />
                        </Button>
                    </div>
                    <div>
                        <div className="flex gap-4 pb-[20px] border-b-[1px] border-b-[#BBBBBB] mt-4 text-[#666666]">
                            <Button
                                variant={activeTab === 'appointment' ? 'default' : 'outline'}
                                onClick={() => setActiveTab('appointment')}
                                className={`${activeTab === 'appointment' ? 'bg-[#4290E9] text-white ' : 'bg-[#E4E4E4]'} hover:bg-[#4996ee] hover:text-white min-w-[120px]`}
                            >
                                Appointment
                            </Button>
                            <Button
                                variant={activeTab === 'square_footage' ? 'default' : 'outline'}
                                onClick={() => setActiveTab('square_footage')}
                                className={`${activeTab === 'square_footage' ? 'bg-[#4290E9] text-white' : 'bg-[#E4E4E4]'} hover:bg-[#4996ee] hover:text-white min-w-[120px]`}
                            >
                                Square Footage
                            </Button>
                            {/* <Button
                                variant={activeTab === 'history' ? 'default' : 'outline'}
                                onClick={() => setActiveTab('history')}
                                className={`${activeTab === 'history' ? 'bg-[#4290E9] text-white' : 'bg-[#E4E4E4]'} hover:bg-[#4996ee] hover:text-white min-w-[120px]`}
                            >
                                History
                            </Button> */}
                        </div>

                    </div>
                </DialogHeader>
                <div className="p-4 overflow-y-auto max-h-[80vh] px-2">

                    {activeTab === 'appointment' && !isEdit && (
                        <AppointmentTab currentOrder={currentOrder} serviceId={serviceId} />
                    )}
                    {activeTab === 'appointment' && isEdit && (
                        <EditAppointmentTab
                            currentOrder={currentOrder} serviceId={serviceId} agentData={agentData}
                        />
                    )}

                    {activeTab === 'square_footage' && !isEdit && (
                        <SquareFootage currentOrder={currentOrder} />

                    )}
                    {activeTab === 'square_footage' && isEdit && (
                        <EditSquareFootage currentOrder={currentOrder} />

                    )}

                    {activeTab === 'history' && (
                        <HistoryTab />
                    )}
                    {isEdit &&
                        <div className="w-full flex justify-end gap-[10px] mt-[40px]">
                            <Button
                                onClick={() => {
                                    onClose()
                                    setIsEdit(false)
                                }}
                                className="bg-transparent border-[1px] text-[14px] flex justify-center items-center border-[#4290E9] text-[#4290E9]  w-[132px] h-[42px] hover:text-white hover:bg-[#4290E9]"
                            >

                                Close
                            </Button>
                            <Button
                                onClick={() => {
                                    onClose()
                                    setIsEdit(false)
                                }}
                                // onClick={() => { setIsEdit(true) }}
                                className="bg-[#4290E9] border-[1px] text-[14px] flex justify-center items-center border-[#4290E9] text-[#fff]  w-[132px] h-[42px] hover:text-white hover:bg-[#4e9af1]"
                            >
                                Save Changes
                            </Button>
                        </div>
                    }
                    {!isEdit &&
                        <div className="w-full flex justify-end gap-[10px] mt-[40px]">
                            {/* <Button
                                className="bg-transparent border-[1px] text-[14px] flex justify-center items-center border-[#4290E9] text-[#4290E9]  w-[132px] h-[42px] hover:text-white hover:bg-[#4290E9]"
                            >
                                View Order
                            </Button> */}
                            <Button
                                onClick={() => { setIsEdit(true) }}
                                className="bg-[#4290E9] border-[1px] text-[14px] flex justify-center items-center border-[#4290E9] text-[#fff]  w-[132px] h-[42px] hover:text-white hover:bg-[#4e9af1]"
                            >
                                Edit
                            </Button>
                        </div>}
                </div>
            </DialogContent>
        </Dialog>
    );
}
