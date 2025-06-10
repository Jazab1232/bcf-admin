// components/ConfirmationDialog.tsx
"use client"
import { parseDate } from "chrono-node"
import React, { useEffect, useRef, useState } from "react"
import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogCancel,
    AlertDialogFooter,
    AlertDialogAction,
} from "@/components/ui/alert-dialog"
import { CalendarIcon, Plus, X } from "lucide-react"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { Calendar } from "./ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover"
import { GetServices } from "@/app/dashboard/global-settings/global-settings"

type Props = {
    open: boolean
    setOpen: (value: boolean) => void
}

const AddDiscountDialog: React.FC<Props> = ({
    open,
    setOpen,
}) => {
    const [activeTab, setActiveTab] = useState('discounts');
    const [codeKey, setCodeKey] = useState("");
    const [percentage, setPercentage] = useState<number | "">("");
    const [description, setDescription] = useState("");
    const [openCalendar, setOpenCalendar] = React.useState(false)
    const [dateValue, setDateValue] = React.useState("")
    const [openDrowndown, setOpenDropdown] = useState(false);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const dropdownRef = useRef<HTMLDivElement>(null);
    type ServiceCategory = { name: string; key: number };
    const [serviceCategories, setServiceCategories] = React.useState<ServiceCategory[]>([]);
    const [date, setDate] = React.useState<Date | undefined>(
        parseDate(dateValue) || undefined
    )
    const [month, setMonth] = React.useState<Date | undefined>(date)
    // Function to handle tab clicks
    const handleTabClick = (tabName: string) => {
        setActiveTab(tabName);
    };
    const handleAddCode = () => {
        console.log("Code Added")
    }
    const handleAddDiscount = () => {
        console.log("Discount Added")
    }
    function formatDate(date: Date | undefined) {
        if (!date) {
            return ""
        }
        return date.toLocaleDateString("en-US", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        })
    }
    // const serviceCategories = [
    //     { name: 'Any Service', checked: true },
    //     { name: '2D Floor Plans', checked: true },
    //     { name: 'Book a Free Quote', checked: false },
    //     { name: 'Cancellation Fee', checked: false },
    //     { name: 'Cinematic 4K Video Tour', checked: false },
    //     { name: 'Cinematic 4K Video Tour w/ Drone', checked: false },
    //     { name: 'Consultation', checked: false },
    //     { name: 'Discount', checked: false },
    //     { name: 'Extra Service', checked: false },
    //     { name: 'HDR Photos & Panos', checked: true },
    //     { name: 'HDR Still Photos & Drone', checked: false },
    //     { name: 'HDR Still Photos', checked: true },
    //     { name: 'Matterport', checked: false },
    //     { name: 'Photorealistic 3D Floor Plans', checked: false },
    //     { name: 'Printing Fee', checked: false },
    //     { name: 'Schedule Fee', checked: false },
    //     { name: 'Staging', checked: false },
    //     { name: 'Standard Photos & Panos', checked: true },
    //     { name: 'Standard Still w/ Drone', checked: true },
    //     { name: 'Standard Still Photos', checked: true },
    //     { name: 'Twilight', checked: false },
    //     { name: 'Twilight Footage', checked: false },
    //     { name: 'Twilight w/ Drone Photos', checked: false },
    //     { name: 'Video Tour', checked: true },
    //     { name: 'Video Tour w/ Drone', checked: false },
    // ];
    // useEffect(() => {
    //     const initialSelected = serviceCategories
    //         .filter(category => category.checked)
    //         .map(category => category.name);
    //     setSelectedCategories(initialSelected);
    // }, []); // Empty dependency array ensures it runs only once

    // Effect to handle clicks outside the dropdown to close it

    React.useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            console.log('Token not found.');
            return;
        }

        GetServices(token)
            .then(data => setServiceCategories(Array.isArray(data.data) ? data.data : []))
            .catch(err => console.log(err.message));
    }, []);
    // const router = useRouter();
    console.log("services", serviceCategories)
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            // If the click is outside the dropdown and the dropdown is open, close it
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpenDropdown(false);
            }
        };

        // Add event listener when the component mounts
        document.addEventListener('mousedown', handleClickOutside);
        // Clean up event listener when the component unmounts
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [dropdownRef]); // Re-run effect if dropdownRef changes

    // Function to toggle the dropdown's visibility
    const toggleDropdown = () => {
        setOpenDropdown(!openDrowndown);
    };
    // Function to handle checkbox changes
    const handleCheckboxChange = (categoryName: string) => {
        setSelectedCategories((prevSelected) => {
            if (prevSelected.includes(categoryName)) {
                // If already selected, remove it
                return prevSelected.filter((name) => name !== categoryName);
            } else {
                // If not selected, add it
                return [...prevSelected, categoryName];
            }
        });
    };
    console.log("selected category", selectedCategories)
    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogContent className="w-[320px] md:w-[445px] h-[650px] rounded-[8px] p-4 md:p-6 gap-[10px] font-alexandria overflow-y-auto">
                <div onClick={(e) => e.stopPropagation()}
                    onChange={(e) => e.stopPropagation()}>
                    <AlertDialogHeader>
                        <AlertDialogTitle className="flex items-center justify-between text-[#4290E9] text-[18px] font-[600]">
                            ADD DISCOUNT
                            <AlertDialogCancel className="border-none !shadow-none">
                                <X className="!w-[20px] !h-[20px] cursor-pointer text-[#7D7D7D]" />
                            </AlertDialogCancel>
                        </AlertDialogTitle>
                    </AlertDialogHeader>
                    <div className="flex flex-col gap-y-4 " >
                        <hr className="w-full h-[1px] text-[#BBBBBB]" />
                        <div className="flex items-center justify-between">
                            <button
                                className={`
                                        flex-1 px-5 py-3 text-sm rounded-[6px] font-semibold cursor-pointer transition-all duration-300 ease-in-out
                                        ${activeTab === 'discounts'
                                        ? 'bg-[#4290E9] text-white '
                                        : 'bg-[#E4E4E4] text-[#666666] hover:bg-gray-200 '}
                                        mr-2.5 
                                        `}
                                onClick={(e) => { handleTabClick('discounts'); e.stopPropagation(); }}
                            >
                                DISCOUNTS
                            </button>
                            <button
                                className={`
                                        flex-1 px-5 py-3 text-sm rounded-[6px] font-semibold cursor-pointer transition-all duration-300 ease-in-out
                                        ${activeTab === 'codes'
                                        ? 'bg-[#4290E9] text-white'
                                        : 'bg-[#E4E4E4] text-[#666666] hover:bg-gray-200'}
                                       `}
                                onClick={(e) => { handleTabClick('codes'); e.stopPropagation(); }}
                            >
                                CODES
                            </button>
                        </div>
                        <div>
                            {activeTab === 'discounts' && (
                                <div >
                                    <div className='grid grid-cols-2 gap-[16px]'>
                                        <div>
                                            <label className="text-[#424242]" htmlFor="">Percentage</label>
                                            <Input className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" placeholder="20" />
                                        </div>
                                        <div>
                                            <label className="text-[#424242]" htmlFor="">Quantity</label>
                                            <Input className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="number" placeholder="6" />
                                        </div>
                                        <div className="col-span-2">
                                            <label htmlFor="" className='text-[16px] font-normal text-[#424242]'>Name</label>
                                            <Input className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                        </div>
                                        <div className="col-span-2">
                                            <label className="text-[#424242]" htmlFor="">Expiry Date</label>
                                            <div className="relative flex gap-2 w-full">
                                                <Input
                                                    id="date"
                                                    value={dateValue}
                                                    className="h-[42px] w-full bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px] pr-10"
                                                    onChange={(e) => {
                                                        setDateValue(e.target.value)
                                                        const date = parseDate(e.target.value)
                                                        if (date) {
                                                            setDate(date)
                                                            setMonth(date)
                                                        }
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === "ArrowDown") {
                                                            e.preventDefault()
                                                            setOpenCalendar(true)
                                                        }
                                                    }}
                                                />
                                                <Popover open={openCalendar} onOpenChange={setOpenCalendar}>
                                                    <PopoverTrigger asChild>
                                                        <Button
                                                            id="date-picker"
                                                            variant="ghost"
                                                            className="absolute [&_svg]:size-6 top-8 right-2 size-6 -translate-y-1/2"
                                                        >
                                                            <CalendarIcon className="w-6 h-6 text-[#1E6FCC]" />
                                                            <span className="sr-only">Select date</span>
                                                        </Button>
                                                    </PopoverTrigger>
                                                    <PopoverContent className="w-auto overflow-hidden p-0" align="end">
                                                        <Calendar
                                                            mode="single"
                                                            selected={date}
                                                            captionLayout="dropdown"
                                                            month={month}
                                                            onMonthChange={setMonth}
                                                            onSelect={(date) => {
                                                                setDate(date)
                                                                setDateValue(formatDate(date))
                                                                setOpenCalendar(false)
                                                            }}
                                                        />
                                                    </PopoverContent>
                                                </Popover>
                                            </div>
                                        </div>
                                        <div className="col-span-2">
                                            <div className='flex items-center justify-between' ref={dropdownRef}>
                                                <p className='font-normal text-base text-[#424242]'>Required Services</p>
                                                <div className='flex items-center gap-x-[10px]  relative' >
                                                    <p className='text-base font-semibold font-raleway text-[#6BAE41]'>Add</p>
                                                    <Plus className='w-[18px] h-[18px] bg-[#6BAE41] text-white rounded-sm cursor-pointer' onClick={toggleDropdown}
                                                        aria-expanded={openDrowndown}
                                                        aria-haspopup="true" />
                                                </div>
                                                {openDrowndown && (
                                                    <div
                                                        className="absolute shadow-lg border border-[#BBBBBB] z-10 mt-2 w-72 md:w-80 lg:w-[400px] bg-[#EEEEEE] text-[#666666] overflow-hidden"
                                                        role="menu"
                                                        aria-orientation="vertical"
                                                        onClick={(e) => e.stopPropagation}
                                                    >
                                                        <div className="py-2 max-h-96 overflow-y-auto">
                                                            {serviceCategories?.map((category) => (
                                                                <label
                                                                    key={category.name}
                                                                    className="flex items-center px-4 py-2 hover:bg-gray-300 cursor-pointer text-[16px] font-normal"
                                                                >
                                                                    <input
                                                                        type="checkbox"
                                                                        className="form-checkbox h-4 w-4 rounded"
                                                                        checked={selectedCategories.includes(category.name)}
                                                                        onChange={() => handleCheckboxChange(category.name)}
                                                                        aria-checked={selectedCategories.includes(category.name)}
                                                                        role="menuitemcheckbox"
                                                                    />
                                                                    <span className="ml-3 text-[#666666] text-[16px] font-normal">{category.name}</span>
                                                                </label>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="col-span-2">
                                            {selectedCategories.map((service, index) => (
                                                <p
                                                    key={index}
                                                    className='h-[42px] bg-[#EEEEEE] text-[#666666] border-[1px] border-[#BBBBBB] mt-[12px] w-full rounded-[6px] flex items-center px-3'
                                                >
                                                    {service}
                                                </p>
                                            ))}

                                        </div>
                                        <div className="col-span-2">
                                            <label htmlFor="" className='text-[16px] font-normal text-[#666666]'>Description</label>
                                            <textarea
                                                className="h-[200px] w-full p-3 rounded-[6px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                                            />
                                        </div>
                                    </div>
                                    <hr className="w-full h-[1px] text-[#BBBBBB]" />
                                    <AlertDialogFooter className="flex flex-col md:flex-row md:justify-center gap-[5px]  mt-2 font-alexandria">
                                        <AlertDialogCancel onClick={(e) => { e.stopPropagation() }} className="bg-white w-full md:w-[176px] h-[44px] text-[20px] font-[400] border border-[#0078D4] text-[#0078D4] hover:bg-[#f1f8ff]">
                                            Cancel
                                        </AlertDialogCancel>
                                        <AlertDialogAction
                                            onClick={(e) => { handleAddDiscount(); e.stopPropagation(); }}
                                            className="bg-[#4290E9] text-white hover:bg-[#005fb8] w-full  md:w-[176px] h-[44px] font-[400] text-[20px]"
                                        >
                                            Add
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </div>
                            )}
                            {activeTab === 'codes' && (
                                <div>
                                    <div className='grid grid-cols-2 gap-[16px]'>
                                        <div>
                                            <label className="text-[#424242]" htmlFor="">CODE Key</label>
                                            <Input value={codeKey}
                                                onClick={(e) => e.stopPropagation}
                                                onChange={(e) => setCodeKey(e.target.value)} className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                        </div>
                                        <div>
                                            <label className="text-[#424242]" htmlFor="">Percentage</label>
                                            <Input value={percentage}
                                                onClick={(e) => e.stopPropagation}
                                                onChange={(e) => setPercentage(Number(e.target.value))} className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="number" placeholder="20" />
                                        </div>
                                        <div className="col-span-2">
                                            <label htmlFor="" className='text-[16px] font-normal text-[#666666]'>Description</label>
                                            <textarea value={description}
                                                onClick={(e) => e.stopPropagation}
                                                onChange={(e) => setDescription(e.target.value)}
                                                className="h-[200px] w-full p-3 rounded-[6px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                                            />
                                        </div>
                                    </div>
                                    <hr className="w-full h-[1px] text-[#BBBBBB]" />
                                    <AlertDialogFooter className="flex flex-col md:flex-row md:justify-center gap-[5px]  mt-2 font-alexandria">
                                        <AlertDialogCancel onClick={(e) => { e.stopPropagation() }} className="bg-white w-full md:w-[176px] h-[44px] text-[20px] font-[400] border border-[#0078D4] text-[#0078D4] hover:bg-[#f1f8ff]">
                                            Cancel
                                        </AlertDialogCancel>
                                        <AlertDialogAction
                                            onClick={(e) => { handleAddCode(); e.stopPropagation(); }}
                                            className="bg-[#4290E9] text-white hover:bg-[#005fb8] w-full  md:w-[176px] h-[44px] font-[400] text-[20px]"
                                        >
                                            Add
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </div>
                            )}
                        </div>

                    </div>
                </div>

            </AlertDialogContent>
        </AlertDialog>
    )
}

export default AddDiscountDialog
