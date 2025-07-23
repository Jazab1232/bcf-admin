import DynamicMap from '@/components/DYnamicMap';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import dayjs from 'dayjs';

import React, { useEffect, useState } from 'react'
import { Order } from '../../orders/page';
import AddNotesDialog from './AddNotesDialog';
interface Notes {
    name: string;
    note: string;
    date: string
}
interface CoAgent {
    name: string;
    email?: string
}
interface AppointmentTab {
    currentOrder?: Order;
    serviceId: number
}
function AppointmentTab({ currentOrder, serviceId }: AppointmentTab) {
    const [agent, setAgent] = useState("");
    const [company, setCompany] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [contactEmail, setContactEmail] = useState("");
    const [coAgent, setCoAgent] = useState<CoAgent[]>([]);
    const [firstCoAgentName, setFirstCoAgentName] = useState("");
    // const [coAgentEmail, setCoAgentEmail] = useState("");
    // const [agentNotes, setAgentNotes] = useState("");
    const [vendor, setVendor] = useState("");
    const [services, setServices] = useState("");
    const [serviceOption, setServiceOption] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [listing, setListing] = useState("");
    const [squareFootage, setSquareFootage] = useState("");
    const [notes, setNotes] = useState<Notes[]>([]);
    const [openAddNotesDialog, setOpenAddNotesDialog] = useState(false);
    console.log('notes', notes);
    console.log('coAgent', coAgent);

    useEffect(() => {

        setAgent(currentOrder?.agent?.first_name
            ? `${currentOrder.agent.first_name} ${currentOrder.agent.last_name}`
            : ''
        );
        setCompany(currentOrder?.agent?.company_name ?? '')
        setContactNumber(currentOrder?.agent.primary_phone ?? '')
        setContactEmail(currentOrder?.agent?.email ?? '')
        setContactNumber(currentOrder?.agent?.primary_phone ?? '')
        const currentVendor = currentOrder?.slots.find((slots) => {
            return slots.service_id == serviceId
        })
        const currentServiceSlots = currentOrder?.slots.filter((slots) => {
            return slots.service_id == serviceId
        })
        if (currentServiceSlots && currentServiceSlots.length > 0) {
            const formattedDate = dayjs(currentServiceSlots[0].date).format('dddd, MMMM D');
            const sortedSlots = [...currentServiceSlots].sort((a, b) =>
                a.start_time.localeCompare(b.start_time)
            );

            const startTime = dayjs(`${currentServiceSlots[0].date}T${sortedSlots[0].start_time}`).format('h:mm A');
            const endTime = dayjs(`${currentServiceSlots[0].date}T${sortedSlots[sortedSlots.length - 1].end_time}`).format('h:mm A');
            const timeRange = `${startTime} - ${endTime}`;

            setTime(timeRange)
            setDate(formattedDate)
        }
        const currentService = currentOrder?.services.find((service) => {
            return service.service.id == serviceId
        })

        setServices(currentService?.service?.name ?? '')
        setVendor(currentVendor?.vendor?.first_name ?
            `${currentVendor?.vendor?.first_name} ${currentVendor?.vendor?.last_name}`
            : ''
        )
        setServiceOption(currentService?.option?.title ?? '')
        setListing(currentOrder?.property ? `${currentOrder?.property.address}, ${currentOrder?.property.city}, ${currentOrder?.property.province}` : '')
        setSquareFootage(String(currentOrder?.property?.square_footage))
        // @ts-expect-error  error
        setNotes(currentOrder?.notes ? JSON.parse(currentOrder?.notes) as Notes[] : []);

        try {
            const raw = currentOrder?.co_agents;

            let parsed: CoAgent[] = [];

            if (typeof raw === "string") {
                parsed = JSON.parse(raw);
            } else if (Array.isArray(raw)) {
                parsed = raw;
            }

            if (Array.isArray(parsed)) {
                setCoAgent(parsed);
                setFirstCoAgentName(parsed[0]?.name ?? "");
            } else {
                setCoAgent([]);
                setFirstCoAgentName("");
            }
        } catch (error) {
            console.error("Invalid co_agents:", error);
            setCoAgent([]);
            setFirstCoAgentName("");
        }


    }, [currentOrder, serviceId])
    return (
        <div className=" w-full grid grid-cols-2 gap-4">
            <div className="col-span-1 font-alexandria">
                <Label className="text-[14px] text-[#424242] " htmlFor="">Agent</Label>
                <Input
                    readOnly
                    value={agent}
                    // onChange={(e) => setAddress(e.target.value)}
                    // placeholder="e.g 4445 Parker St"
                    className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]"
                    type="text"
                />

            </div>
            <div className="col-span-1">
                <Label className="text-[14px] text-[#424242] " htmlFor="">Company</Label>
                <Input
                    readOnly
                    value={company}
                    // onChange={(e) => setAddress(e.target.value)}
                    // placeholder="e.g 4445 Parker St"
                    className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]"
                    type="text"
                />

            </div>
            <div className="col-span-1">
                <Label className="text-[14px] text-[#424242] " htmlFor="">Contact Number</Label>
                <Input
                    readOnly
                    value={contactNumber}
                    // onChange={(e) => setAddress(e.target.value)}
                    // placeholder="e.g 4445 Parker St"
                    className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]"
                    type="text"
                />

            </div>
            <div className="col-span-1">
                <Label className="text-[14px] text-[#424242] " htmlFor="">Contact Email</Label>
                <Input
                    readOnly
                    value={contactEmail}
                    // onChange={(e) => setAddress(e.target.value)}
                    // placeholder="e.g 4445 Parker St"
                    className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]"
                    type="text"
                />

            </div>
            <div className="col-span-1">
                <Label className="text-[14px] text-[#424242] " htmlFor="">Co-Agent</Label>
                <Input
                    readOnly
                    value={firstCoAgentName}
                    // onChange={(e) => setAddress(e.target.value)}
                    // placeholder="e.g 4445 Parker St"
                    className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]"
                    type="text"
                />

            </div>
            <div className="col-span-1">
                <Label className="text-[14px] text-[#424242] " htmlFor="">Contact Number</Label>
                <Input
                    readOnly
                    // value={address}
                    // onChange={(e) => setAddress(e.target.value)}
                    // placeholder="e.g 4445 Parker St"
                    className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]"
                    type="text"
                />

            </div>
            <div className="col-span-1">
                <Label className="text-[14px] text-[#424242] " htmlFor="">Co Agent Email</Label>
                <Input
                    readOnly
                    // value={address}
                    // onChange={(e) => setAddress(e.target.value)}
                    // placeholder="e.g 4445 Parker St"
                    className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]"
                    type="text"
                />

            </div>
            <div className="col-span-2">
                <Label className="text-[14px] text-[#424242] " htmlFor="">Agent Notes (Not Viewable by Agent)</Label>
                <Textarea
                    // value={address}
                    // onChange={(e) => setAddress(e.target.value)}

                    className=" bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px] resize-none h-[100px] "

                />

            </div>
            <div className="col-span-2">
                <Label className="text-[14px] text-[#424242] " htmlFor="">Vendor</Label>
                <Input
                    readOnly
                    value={vendor}
                    // onChange={(e) => setAddress(e.target.value)}
                    // placeholder="e.g 4445 Parker St"
                    className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]"
                    type="text"
                />

            </div>
            <div className="col-span-1">
                <Label className="text-[14px] text-[#424242] " htmlFor="">Services</Label>
                <Input
                    readOnly
                    value={services}
                    // onChange={(e) => setAddress(e.target.value)}
                    // placeholder="e.g 4445 Parker St"
                    className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]"
                    type="text"
                />

            </div>
            <div className="col-span-1">
                <Label className="text-[14px] text-[#424242] " htmlFor="">Service Option</Label>
                <Input
                    readOnly
                    value={serviceOption}
                    // onChange={(e) => setAddress(e.target.value)}
                    // placeholder="e.g 4445 Parker St"
                    className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]"
                    type="text"
                />

            </div>

            <div className="col-span-1">
                <Label className="text-[14px] text-[#424242] " htmlFor="">Date</Label>
                <Input
                    readOnly
                    value={date}
                    // onChange={(e) => setAddress(e.target.value)}
                    // placeholder="e.g 4445 Parker St"
                    className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]"
                    type="text"
                />

            </div>
            <div className="col-span-1">
                <Label className="text-[14px] text-[#424242] " htmlFor="">Time</Label>
                <Input
                    readOnly
                    value={time}
                    // onChange={(e) => setAddress(e.target.value)}
                    // placeholder="e.g 4445 Parker St"
                    className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]"
                    type="text"
                />

            </div>
            <div className="col-span-1">
                <Label className="text-[14px] text-[#424242] " htmlFor="">Listing</Label>
                <Input
                    readOnly
                    value={listing}
                    // onChange={(e) => setAddress(e.target.value)}
                    // placeholder="e.g 4445 Parker St"
                    className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]"
                    type="text"
                />

            </div>
            <div className="col-span-1">
                <Label className="text-[14px] text-[#424242] " htmlFor="">Square Footage</Label>
                <Input
                    readOnly
                    value={squareFootage}
                    // onChange={(e) => setAddress(e.target.value)}
                    // placeholder="e.g 4445 Parker St"
                    className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]"
                    type="text"
                />

            </div>
            <div className="w-full h-[300px] col-span-2">
                <DynamicMap
                    address={currentOrder?.property.address}
                    city={currentOrder?.property.city}
                    province={currentOrder?.property.province}
                    country={currentOrder?.property.country ? currentOrder?.property.country : ""}
                />
            </div>
            <div className="col-span-2">
                <Label className="text-[14px] text-[#424242] " htmlFor="">Notes</Label>
                {notes.map((note, idx) => {
                    const dateObj = new Date(note.date);
                    const formattedDate = `${dateObj.getDate().toString().padStart(2, '0')} ${(
                        dateObj.getMonth() + 1
                    )
                        .toString()
                        .padStart(2, '0')} ${dateObj.getFullYear().toString().slice(-2)}`;

                    return (
                        <div
                            key={idx}
                            className="relative bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px] h-[100px] p-2 rounded resize-none overflow-auto text-sm"
                        >
                            <p className="whitespace-pre-wrap">{note.note}</p>
                            <div className="absolute bottom-[24px] right-2 text-xs text-gray-500 italic">
                                {formattedDate}
                            </div>
                            <div className="absolute bottom-1 right-2 text-xs text-gray-500 italic">
                                {note.name}
                            </div>

                        </div>
                    );
                })}

                <div className="flex justify-end mt-[10px]">
                    <Button
                        onClick={() => { setOpenAddNotesDialog(true) }}
                        className="bg-[#4290E9] border-[1px] text-[14px] flex justify-center items-center border-[#4290E9] text-[#fff]  w-[110px] h-[37px] hover:text-white hover:bg-[#4e9af1]"
                    >Add Note</Button>
                </div>
                <AddNotesDialog
                    open={openAddNotesDialog}
                    setOpen={setOpenAddNotesDialog}
                    notes={notes}
                    setNotes={setNotes}
                />
            </div>
        </div>
    )
}

export default AppointmentTab