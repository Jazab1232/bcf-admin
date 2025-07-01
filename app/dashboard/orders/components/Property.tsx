import { Get } from '@/app/dashboard/agents/agents';
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Agent } from '../../../../components/AgentTable';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../components/ui/select';
import { DropDownArrow, EditIcon3 } from '../../../../components/Icons';
import { Plus } from 'lucide-react';
import AddAgentDialog from './AddAgentDialog';
import { Listings } from '@/app/dashboard/listings/page';
import { GetListing } from '@/app/dashboard/listings/listing';
import AddListingDialog from './AddListingDialog';
import { useOrderContext } from '../context/OrderContext';

const Property = () => {
    const {
        selectedAgentId,
        setSelectedAgentId,
        selectedListingId,
        setSelectedListingId,
    } = useOrderContext();
    const [agentData, setAgentData] = useState<Agent[]>([]);
    const [listingData, setListingData] = useState<Listings[]>([]);
    //const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
    //const [selectedListingId, setSelectedListingId] = useState<string | null>(null);
    const [isEditingAgent, setIsEditingAgent] = useState(false);
    const [isEditingListing, setIsEditingListing] = useState(false);
    const selectedAgent = useMemo(() => {
        return agentData.find((agent) => agent.uuid === selectedAgentId) || null;
    }, [agentData, selectedAgentId]);
    const selectedListing = useMemo(() => {
        return listingData.find((listing) => listing.uuid === selectedListingId) || null;
    }, [listingData, selectedListingId]);
    const [openAddAgentDialog, setOpenAddAgentDialog] = useState(false);
    const [openAddListingDialog, setOpenAddListingDialog] = useState(false);

    const fetchAgents = useCallback(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            console.log("Token not found.");
            return;
        }

        Get(token)
            .then((data) => setAgentData(Array.isArray(data.data) ? data.data : []))
            .catch((err) => console.log("Error fetching data:", err.message));
    }, []);

    useEffect(() => {
        fetchAgents();
    }, [fetchAgents]);

    const fetchListings = useCallback(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            console.log('Token not found.')
            return;
        }

        GetListing(token)
            .then(data => setListingData(Array.isArray(data.data) ? data.data : []))
            .catch(err => console.log(err.message));
    }, []);
    useEffect(() => {
        fetchListings();
    }, [fetchListings]);
    console.log('listingData', listingData);
    return (
        <div className='pt-7 pl-[257px] pr-[211px] pb-[80px] font-alexandria'>
            <div className='py-[10px] pl-[10px] flex flex-col gap-[30px]'>
                <div className='flex flex-col gap-[14px]'>
                    <p className='text-[14px] font-[400] text-[#424242]'>Agent <span className="text-red-500">*</span></p>
                    <div className='flex items-start justify-between'>
                        <div className='flex items-center gap-4'>
                            <Select
                                value={selectedAgentId ?? ""}
                                onValueChange={(value) => {
                                    setSelectedAgentId(value);
                                }}
                            >
                                <SelectTrigger className="w-[432px] h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] flex items-center justify-between px-3 [&>svg]:hidden [&>span.custom-arrow>svg]:block">
                                    <SelectValue placeholder="Select Agent" />
                                    <span className="custom-arrow">
                                        <DropDownArrow />
                                    </span>
                                </SelectTrigger>

                                <SelectContent>
                                    {agentData.map((agent) => (
                                        <SelectItem key={agent.uuid ?? ''} value={agent.uuid ?? ''}>
                                            {agent.first_name} {agent.last_name} – {agent.company_name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <div
                                className={`cursor-pointer ${!selectedAgentId ? 'pointer-events-none opacity-50' : ''}`}
                                onClick={() => {
                                    if (!selectedAgentId) return;
                                    setIsEditingAgent(true);
                                    setOpenAddAgentDialog(true);
                                }}
                            >
                                <EditIcon3 />
                            </div>
                        </div>
                        <div className='flex items-center gap-x-[3px] cursor-pointer' onClick={() => {
                            setIsEditingAgent(false);
                            setOpenAddAgentDialog(true);
                            setSelectedAgentId(null);
                        }}>
                            <Plus className='w-[12px] h-[12px] bg-[#1E6FCC] text-white' />
                            <p className='text-[10px] font-semibold font-raleway text-[#1E6FCC]'>Create New Agent</p>
                        </div>
                        <AddAgentDialog
                            open={openAddAgentDialog}
                            setOpen={setOpenAddAgentDialog}
                            uuid={isEditingAgent ? selectedAgent?.uuid : null}
                            onSuccess={() => {
                                fetchAgents();
                            }}
                        />
                    </div>
                    {selectedAgent && (
                        <div className='flex flex-col'>
                            <p className='text-[#4290E9] font-[400] text-[20px]'>
                                {selectedAgent.first_name} {selectedAgent.last_name}
                            </p>
                            <p className='text-[#666666] font-[400] text-[16px]'>
                                {selectedAgent.company_name}
                            </p>
                            <p className='text-[#666666] font-[400] text-[16px]'>
                                {selectedAgent.email}
                            </p>
                            <p className='text-[#666666] font-[400] text-[16px]'>
                                {selectedAgent.primary_phone}
                            </p>
                        </div>
                    )}
                </div>
                <div className='flex flex-col gap-[14px]'>
                    <p className='text-[14px] font-[400] text-[#424242]'>Listing <span className="text-red-500">*</span></p>
                    <div className='flex items-start justify-between'>
                        <div className='flex items-center gap-4'>
                            <Select
                                value={selectedListingId ?? ""}
                                onValueChange={(value) => {
                                    setSelectedListingId(value);
                                }}
                            >
                                <SelectTrigger className="w-[432px] h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] flex items-center justify-between px-3 [&>svg]:hidden [&>span.custom-arrow>svg]:block">
                                    <SelectValue placeholder="Select Listing" />
                                    <span className="custom-arrow">
                                        <DropDownArrow />
                                    </span>
                                </SelectTrigger>

                                <SelectContent>
                                    {listingData.map((listing) => (
                                        <SelectItem key={listing.uuid ?? ''} value={listing.uuid ?? ''}>
                                            {listing.address}, {listing.city}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <div
                                className={`cursor-pointer ${!selectedListingId ? 'pointer-events-none opacity-50' : ''}`}
                                onClick={() => {
                                    if (!selectedListingId) return;
                                    setIsEditingListing(true);
                                    setOpenAddListingDialog(true);
                                }}
                            >
                                <EditIcon3 />
                            </div>

                        </div>
                        <div className='flex items-center gap-x-[3px] cursor-pointer' onClick={() => {
                            setIsEditingListing(false);
                            setOpenAddListingDialog(true);
                            setSelectedListingId(null);
                        }}>
                            <Plus className='w-[12px] h-[12px] bg-[#1E6FCC] text-white' />
                            <p className='text-[10px] font-semibold font-raleway text-[#1E6FCC]'>Create New Listing</p>
                        </div>
                        <AddListingDialog
                            open={openAddListingDialog}
                            setOpen={setOpenAddListingDialog}
                            uuid={isEditingListing ? selectedListing?.uuid : null}
                            onSuccess={() => {
                                fetchListings();
                            }}
                        />
                    </div>
                    {selectedListing && (
                        <div className='flex flex-col'>
                            <p className='text-[#4290E9] font-[400] text-[20px]'>
                                {selectedListing.address}, {selectedListing.city}
                            </p>
                            <p className='text-[#666666] font-[400] text-[16px]'>
                                {selectedListing.agent.first_name} {selectedListing.agent.last_name}
                            </p>
                            <p className='text-[#666666] font-[400] text-[16px]'>
                                {selectedListing.agent.email}
                            </p>
                            <p className='text-[#666666] font-[400] text-[16px]'>
                                {selectedListing.agent.primary_phone}
                            </p>
                            <p className='text-[#666666] font-[400] text-[16px]'>
                                Est. {selectedListing.square_footage}ft<sup>2</sup>
                            </p>
                        </div>
                    )}
                </div>
                {(selectedListing?.orders?.length ?? 0) > 0 && (
                    <>
                        <p className="text-[14px] font-[400] text-[#424242]">Listing Order History</p>
                        <div className="flex flex-col bg-[#EEEEEE] rounded-[6px] gap-y-1.5 border border-[#BBBBBB]">

                            {selectedListing?.orders?.map((order, idx) => {
                                let statusColor = "";
                                switch (order.order_status) {
                                    case "Cancelled":
                                        statusColor = "bg-[#E06D5E]";
                                        break;
                                    case "Processing":
                                        statusColor = "bg-[#DC9600]";
                                        break;
                                    case "Completed":
                                        statusColor = "bg-[#6BAE41]";
                                        break;
                                    default:
                                        statusColor = "bg-[#BBBBBB]";
                                }
                                return (
                                    <div
                                        key={order.id ?? idx}
                                        className="px-4 py-3 flex items-center justify-between text-[#666666] gap-[30px]"
                                    >
                                        <div className="flex flex-col ">
                                            <p className="text-[#4290E9] text-sm font-medium">
                                                Order #{order.id} -
                                            </p>
                                            <p className="text-[#A8A8A8] text-[10px] font-normal">
                                                {new Date(order.created_at).toLocaleDateString("en-US", {
                                                    year: "2-digit",
                                                    month: "2-digit",
                                                    day: "2-digit",
                                                })}
                                            </p>
                                        </div>

                                        <div className="flex flex-col gap-[2px] text-[14px] font-normal">
                                            <p>Standard Photography (20)</p>
                                            <p>Drone Photography (10)</p>
                                            <p>Floor Plan</p>
                                        </div>

                                        <div className="text-[16px] font-medium">
                                            <p>Total:</p>
                                            <p>${parseFloat(order.amount).toFixed(2)}</p>
                                        </div>
                                        <div
                                            className={`text-white flex items-center justify-center text-[10px] font-normal px-3 py-[2px] rounded-[12px] uppercase ${statusColor}`}
                                        >
                                            {order.order_status}
                                        </div>

                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default Property