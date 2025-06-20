// components/ServiceItem.jsx

import { useState } from "react";
import { ArrowDown, ArrowUp, ChevronDownIcon, DropDownArrow } from "./Icons";

interface ServiceItemProps {
    service: {
        serviceId: string;
        hourlyRate: string | number;
        timeNeeded: string | number;
    };
    servicesData: { uuid: string; name?: string }[]; // adjust shape if needed
}

const ServiceItem = ({ service, servicesData }: ServiceItemProps) => {
    const [showTimeFields, setShowTimeFields] = useState(false);
    const serviceName =
        servicesData.find((s) => s.uuid === service.serviceId)?.name || "Unknown Service";
    return (
        <div>
            {/* Service Name */}
            <div className="col-span-2 mt-4">
                <label className="block text-sm font-normal">Service Name</label>
                <div className="flex items-center gap-x-[20px]">
                    <input
                        type="text"
                        readOnly
                        value={serviceName}
                        className="h-[42px] w-full bg-[#EEEEEE] rounded-[6px] border text-[16px] border-[#BBBBBB] mt-[12px] px-2"
                    />
                    <button
                        type="button"
                        onClick={() => setShowTimeFields(!showTimeFields)}
                        className="mt-[12px]"
                    >
                        {showTimeFields ? <ChevronDownIcon /> : <DropDownArrow />}
                    </button>
                </div>
            </div>
            {showTimeFields && (
                <div className="flex items-center gap-x-3 w-[376px] mt-4">
                    <div className="relative">
                        <label className="block text-sm font-normal">Hourly Rate</label>
                        <input
                            type="text"
                            readOnly
                            value={service.hourlyRate}
                            className="h-[42px] w-full bg-[#EEEEEE] border rounded-[6px] text-[16px] border-[#BBBBBB] mt-[12px] px-2"
                        />
                        <div className="absolute top-[42px] right-2 flex flex-col items-center gap-[3px]">
                            <button type="button" disabled><ArrowUp /></button>
                            <button type="button" disabled><ArrowDown /></button>
                        </div>
                    </div>

                    <div className="relative">
                        <label className="block text-sm font-normal">Time Needed</label>
                        <input
                            type="text"
                            readOnly
                            value={service.timeNeeded}
                            className="h-[42px] w-full bg-[#EEEEEE] rounded-[6px] border text-[16px] border-[#BBBBBB] mt-[12px] px-2"
                        />
                        <div className="absolute top-[42px] right-2 flex flex-col items-center gap-[3px]">
                            <button type="button" disabled><ArrowUp /></button>
                            <button type="button" disabled><ArrowDown /></button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ServiceItem;
