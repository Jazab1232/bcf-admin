"use client"
import React, { useRef, useState } from 'react'
import Image from 'next/image'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Copy, Plus, X } from 'lucide-react'
import DiscountTable from './DiscountTable'
import { toast } from "sonner";
import { Toaster } from 'sonner';
import Link from 'next/link'
import { ArrowDown, ArrowUp, DropDownArrow } from './Icons'
import CloseDialog from './CloseDialog'
import PaymentDialog from './PaymentDialog'
import AddDiscountDialog from './AddDiscountDialog'
// type Card = {
//     id: string;
//     brand: "Visa" | "Mastercard";
//     last4: string;
//     isPrimary: boolean;
// };
const GlobalSettings = () => {
    const [companyName, setCompanyName] = useState('');
    const [companyWebsite, setCompanyWebsite] = useState('');
    const [email, setEmail] = useState('');
    const [primaryPhone, setPrimaryPhone] = useState('');
    const [secondaryPhone, setSecondaryPhone] = useState('');
    const [headquarterAddress, setHeadquarterAddress] = useState('');
    const [city, setCity] = useState('');
    const [province, setProvince] = useState('');
    const [country, setCountry] = useState('');
    const [billingAddress1, setBillingAddress1] = useState('');
    const [billingAddress2, setBillingAddress2] = useState('');
    const [adminReviewRequired, setAdminReviewRequired] = useState(false);
    const [paymentPerKm, setPaymentPerKm] = useState('');
    const [password, setPassword] = useState("");
    const [orderLink, setOrderLink] = useState("");
    const [iframeCode, setIframeCode] = useState(``);
    const CompanyLogofileInputRef = useRef(null)
    const [CompanyLogofileName, setCompanyLogoFileName] = useState('gray-photo-logo.png')
    const [CompanyLogoUrl, setCompanyLogoUrl] = useState('https://cdn.wallpapersafari.com/16/31/B6WRom.jpg')
    const CompanyBannerfileInputRef = useRef(null)
    const [CompanyBannerfileName, setCompanyBannerFileName] = useState('gray-grayson.jpg')
    const [CompanyBannerUrl, setCompanyBannerUrl] = useState('https://cdn.wallpapersafari.com/16/31/B6WRom.jpg')
    const planName = "Team Media Creator Portal";
    const billingCycle = "Monthly";
    const seats = 5;
    const joinDate = "Mar 03, 2021";
    // const [planName, setPlanName] = useState("");
    // const [billingCycle, setBillingCycle] = useState("");
    // const [seats, setSeats] = useState(0);
    // const [joinDate, setJoinDate] = useState("");
    const [startTime, setStartTime] = useState("8:00 AM");
    const [endTime, setEndTime] = useState("8:00 AM");
    const [workWeek, setWorkWeek] = useState('Mon, Tue, Wed, Thu, Fri');
    const [repeat, setRepeat] = useState('Repeat every week');
    const [timeZone, setTimeZone] = useState('(GMT-06:00) Mountain Time - Edmonton');
    const [commuteTime, setCommuteTime] = useState('30 Minutes');
    const [isReoccuringBreak, setIsReoccuringBreak] = useState(false);
    const [isSyncToGoogle, setIsSyncToGoogle] = useState(false);
    const [syncEmailType, setSyncEmailType] = useState('');
    const [openCloseDialog, setOpenCloseDialog] = useState(false);
    const [openPaymentDialog, setOpenPaymentDialog] = useState(false);
    const [openAddDiscountDialog, setOpenAddDiscountDialog] = useState(false);
    const [pendingAction, setPendingAction] = useState<(() => void) | null>(null)
    const [cards, setCards] = useState([
        { id: "1", brand: "Mastercard", last4: "4509", isPrimary: true },
        { id: "2", brand: "Visa", last4: "4625", isPrimary: false },
    ]);
    // setPlanName("Team Media Creator Portal");
    // setBillingCycle("Monthly");
    // setSeats(5);
    // setJoinDate("Mar 03, 2021");
    const workWeekOptions = [
        'Mon, Tue, Wed, Thu, Fri',
        'Mon, Tue, Wed, Thu, Fri, Sat',
        'Mon, Tue, Wed, Thu, Fri, Sat, Sun',
    ];

    const repeatOptions = [
        'Repeat every week',
        'Repeat every month',
        'Repeat every year'
    ];

    const timeZoneOptions = [
        '(GMT-06:00) Mountain Time - Edmonton',
        '(GMT-05:00) Eastern Time - New York',
        '(GMT-08:00) Pacific Time - Los Angeles',
        '(GMT+00:00) UTC - Coordinated Universal Time',
        '(GMT+05:00) Pakistan Standard Time - Karachi'
    ];

    const commuteTimeOptions = [
        '5 Minutes',
        '10 Minutes',
        '15 Minutes',
        '30 Minutes',
        '45 Minutes',
        '1 Hour'
    ];
    const removeCard = (id: string) => {
        setCards((prev) => prev.filter((card) => card.id !== id));
    };
    const confirmAndExecute = () => {
        pendingAction?.()
        setPendingAction(null)
    }
    const handleFileChange1 = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setCompanyLogoFileName(file.name)
            setCompanyLogoUrl(URL.createObjectURL(file))
        }
    }

    const triggerFileInput1 = () => {
        if (CompanyLogofileInputRef.current) {
            (CompanyLogofileInputRef.current as HTMLInputElement).click()
        }
    }
    const handleFileChange2 = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setCompanyBannerFileName(file.name)
            setCompanyBannerUrl(URL.createObjectURL(file))
        }
    }

    const triggerFileInput2 = () => {
        if (CompanyBannerfileInputRef.current) {
            (CompanyBannerfileInputRef.current as HTMLInputElement).click()
        }
    }
    const handleCopy = () => {
        navigator.clipboard.writeText(orderLink);
        toast.success("Order Link copied!")
    };
    const handleCopy2 = () => {
        navigator.clipboard.writeText(iframeCode);
        toast.success("iFrame code copied!")
    };
    const handleReset = () => {
        setPassword("");
    };
    const timeToMinutes = (t: string) => {
        const [timePart, period] = t.split(" ");
        const test = timePart.split(":").map(Number);
        let hour = test[0];
        const minuteValue = test[1];
        const minute = minuteValue; // Use const for minute
        if (period === "PM" && hour < 12) hour += 12;
        if (period === "AM" && hour === 12) hour = 0;
        return hour * 60 + minute;
    };

    const minutesToTime = (mins: number) => {
        mins = (mins + 1440) % 1440;
        let hour = Math.floor(mins / 60);
        const minute = mins % 60; // <-- changed let to const
        const period = hour >= 12 ? "PM" : "AM";
        hour = hour % 12;
        if (hour === 0) hour = 12;
        return `${hour}:${minute.toString().padStart(2, "0")} ${period}`;
    };

    const handleIncrement = () => {
        const newMinutes = timeToMinutes(startTime) + 1;
        setStartTime(minutesToTime(newMinutes));
    };

    const handleDecrement = () => {
        const newMinutes = timeToMinutes(startTime) - 1;
        setStartTime(minutesToTime(newMinutes));
    };
    const handleIncrement1 = () => {
        const newMinutes = timeToMinutes(endTime) + 1;
        setEndTime(minutesToTime(newMinutes));
    };

    const handleDecrement1 = () => {
        const newMinutes = timeToMinutes(endTime) - 1;
        setEndTime(minutesToTime(newMinutes));
    };
    console.log('minute', endTime)
    console.log('workWeek', workWeek)
    console.log('repeat', repeat)
    console.log('timeZone', timeZone)
    console.log('commuteTime', commuteTime)

    return (
        <div className='font-alexandria'>
            <Toaster position="top-right" />
            <form >
                <Accordion type="multiple" defaultValue={["discounts", "profile", "branding", "hours", "vendor", "service", "order", "payment", "account"]} className="w-full space-y-4 ">
                    <AccordionItem value="discounts" className='border-none'>
                        <AccordionTrigger className='px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] text-[#4290E9] text-[18px] font-[600] [&>svg]:text-[#4290E9]  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current'>
                            <div className='flex items-center justify-between w-full'>
                                <p>DISCOUNTS</p>
                                <div onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenAddDiscountDialog(true);
                                }} className='flex items-center gap-x-[10px] pr-[24px]'>
                                    <p className='text-base font-semibold font-raleway'>Add</p>
                                    <Plus className='w-[18px] h-[18px] bg-[#4290E9] text-white rounded-sm' />
                                </div>
                                <AddDiscountDialog
                                    open={openAddDiscountDialog}
                                    setOpen={setOpenAddDiscountDialog}
                                />
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="w-full pb-0">
                            <DiscountTable />
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="profile" className='border-none'>
                        <AccordionTrigger className='px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] text-[#4290E9] text-[18px] font-[600] uppercase [&>svg]:text-[#4290E9]  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current'>COMPANY PROFILE</AccordionTrigger>
                        <AccordionContent className="grid gap-4">
                            <div className='w-full flex flex-col items-center'>
                                <div className='w-full md:w-[410px] py-[32px] px-[10px] md:px-0 flex justify-center flex-col gap-[16px] text-[#424242] text-[14px] font-[400]'>
                                    <div className='grid grid-cols-2 gap-[16px] text-sm font-normal text-[#666666]'>
                                        <div className='col-span-2'>
                                            <p>Explanation of where these assets are used and leveraged, recommended/specify dimensions, color variations, etc.</p>
                                        </div>
                                        <div className='col-span-2'>
                                            <label htmlFor="">Company Name</label>
                                            <Input value={companyName}
                                                onChange={(e) => setCompanyName(e.target.value)} className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" placeholder='BC Floor Plans Media Co' />
                                        </div>
                                        <div className='col-span-2'>
                                            <label htmlFor="">Company Website</label>
                                            <Input value={companyWebsite}
                                                onChange={(e) => setCompanyWebsite(e.target.value)} className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" placeholder='www.bcfloorplans.com' />
                                        </div>
                                        <div className='col-span-2'>
                                            <label htmlFor="">Email</label>
                                            <Input value={email}
                                                onChange={(e) => setEmail(e.target.value)} className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" placeholder='info@bcfloorplans.com' />
                                        </div>
                                        <div>
                                            <label htmlFor="">Primary Phone</label>
                                            <Input value={primaryPhone}
                                                onChange={(e) => setPrimaryPhone(e.target.value)} className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" placeholder='604-666-8787' />
                                        </div>
                                        <div>
                                            <label htmlFor="">Secondary Phone</label>
                                            <Input value={secondaryPhone}
                                                onChange={(e) => setSecondaryPhone(e.target.value)} className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                        </div>
                                        <div className='col-span-2'>
                                            <label htmlFor="">Headquarter Address</label>
                                            <Input value={headquarterAddress}
                                                onChange={(e) => setHeadquarterAddress(e.target.value)} className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" placeholder='7458 Burrard Street' />
                                        </div>
                                        <div>
                                            <label htmlFor="">City</label>
                                            <Input value={city}
                                                onChange={(e) => setCity(e.target.value)} className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" placeholder='Burnaby' />
                                        </div>
                                        <div>
                                            <label htmlFor="">Province</label>
                                            <Input value={province}
                                                onChange={(e) => setProvince(e.target.value)} className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" placeholder='BC' />
                                        </div>
                                        <div className='col-span-2'>
                                            <label htmlFor="">Country</label>
                                            <Input value={country}
                                                onChange={(e) => setCountry(e.target.value)} className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" placeholder='Canada (Default)' />
                                        </div>
                                        <div className='col-span-2'>
                                            <label htmlFor="">Billing Address Line 1</label>
                                            <Input value={billingAddress1}
                                                onChange={(e) => setBillingAddress1(e.target.value)} className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" placeholder='7458 Burrard Street' />
                                        </div>
                                        <div className='col-span-2'>
                                            <label htmlFor="">Billing Address Line 2</label>
                                            <Input value={billingAddress2}
                                                onChange={(e) => setBillingAddress2(e.target.value)} className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                        </div>
                                        <div className='col-span-2'>
                                            <div className='flex items-center justify-between'>
                                                <p >Vendor files must be reviewed by admin before sending to client</p>
                                                <Switch checked={adminReviewRequired}
                                                    onCheckedChange={setAdminReviewRequired} className="data-[state=unchecked]:bg-[#E06D5E] data-[state=checked]:bg-[#6BAE41] float-end" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="branding" className='border-none'>
                        <AccordionTrigger className='px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] text-[#4290E9] text-[18px] font-[600] uppercase [&>svg]:text-[#4290E9]  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current'>BRANDING ASSETS</AccordionTrigger>
                        <AccordionContent className="grid gap-4">
                            <div className='w-full flex flex-col items-center'>
                                <div className='w-full md:w-[410px] py-[32px] px-[10px] md:px-0 flex justify-center flex-col gap-[16px] text-[#424242] text-[14px] font-[400]'>
                                    <p className='text-[#666666] text-sm font-normal'>These branding images appear throughout your site, invoices, and marketing materials. Ensure you follow the recommendations to present the highest quality.</p>
                                    <div className='flex flex-col gap-y-[6px]'>
                                        <div className='flex items-end gap-x-[6px]'>
                                            <Image
                                                src={CompanyLogoUrl}
                                                alt="Company Logo"
                                                width={64}
                                                height={64}
                                                className="h-16 w-16 object-cover border"
                                            />
                                            <div className="flex-1">
                                                <Label className="text-sm  text-gray-600">Company Logo</Label>
                                                <div className="flex items-center bg-gray-100 border border-[#A8A8A8] rounded-[8px] shadow-inner w-full h-10 overflow-hidden">
                                                    <span className="bg-[#EEEEEE] max-w-[246px] text-[16px] font-normal py-2 w-full h-full px-4 focus:outline-none truncate whitespace-nowrap overflow-hidden">{CompanyLogofileName}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={triggerFileInput1}
                                                        className="px-4 bg-[#E4E4E4] text-base font-normal w-[94px] h-full text-[#7D7D7D] border-l border-[#A8A8A8]"
                                                    >
                                                        Browse
                                                    </button>
                                                </div>
                                                <input
                                                    type="file"
                                                    accept="image/png, image/jpeg"
                                                    ref={CompanyLogofileInputRef}
                                                    onChange={handleFileChange1}
                                                    className="hidden"
                                                />
                                            </div>
                                        </div>
                                        <p className="text-[10px] text-[#6BAE41] ">
                                            Company logo 512 x 512, PNG or JPG
                                        </p>
                                    </div>
                                    <div className='flex flex-col gap-y-[6px]'>
                                        <div className='flex items-end gap-x-[6px] flex-1'>
                                            <Image
                                                src={CompanyBannerUrl}
                                                alt="Company Banner"
                                                width={64}
                                                height={64}
                                                className="h-16 w-16 object-cover border"
                                            />
                                            <div className="flex-1 h-full">
                                                <Label className="text-sm font-normal">Company Banner</Label>
                                                <div className="flex items-center bg-gray-100 border border-[#A8A8A8] rounded-[8px] shadow-inner w-full h-10 overflow-hidden">
                                                    <span className="bg-[#EEEEEE] max-w-[246px] text-[16px] font-normal py-2 px-4 focus:outline-none truncate whitespace-nowrap overflow-hidden flex-1">
                                                        {CompanyBannerfileName}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={triggerFileInput2}
                                                        className="px-4 bg-[#E4E4E4] text-base font-normal w-[94px] h-full text-[#7D7D7D] border-l border-[#A8A8A8]"
                                                    >
                                                        Browse
                                                    </button>
                                                </div>


                                                <input
                                                    type="file"
                                                    accept="image/png, image/jpeg"
                                                    ref={CompanyBannerfileInputRef}
                                                    onChange={handleFileChange2}
                                                    className="hidden"
                                                />
                                            </div>
                                        </div>
                                        <p className="text-[10px] text-[#4290E9] ">
                                            Company banner 1600 x 720, PNG or JPG
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="hours" className='border-none'>
                        <AccordionTrigger className='px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] text-[#4290E9] text-[18px] font-[600] uppercase [&>svg]:text-[#4290E9]  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current'>WORK HOURS</AccordionTrigger>
                        <AccordionContent className="grid gap-4">
                            <div className='w-full flex flex-col items-center'>
                                <div className='w-full md:w-[410px] py-[32px] px-[10px] md:px-0 flex justify-center flex-col gap-[16px] text-[#424242] text-[14px] font-[400]'>
                                    <div className='grid grid-cols-2 gap-[16px]'>
                                        <div className='col-span-2'>
                                            <p>Scheduling settings have impact on ordering from all customers - addresses, last job location, working hours, duration of services, travel time, all contribute to your availability.</p>
                                        </div>
                                        <div className='col-span-2'>
                                            <p>Set your working hours that clients can book your services.</p>
                                        </div>
                                        <div className="relative">
                                            <label htmlFor="time" className="block text-sm font-normal">
                                                Start Time
                                            </label>
                                            <Input
                                                id="starttime"
                                                type="text"
                                                value={startTime}
                                                onChange={(e) => setStartTime(e.target.value)}
                                                className="h-[42px] w-full bg-[#EEEEEE] border text-[16px] border-[#BBBBBB] mt-[12px]"
                                            />
                                            <div className="absolute top-[42px] right-2 flex flex-col items-center gap-[3px]">
                                                <button type="button" onClick={handleIncrement}>
                                                    <ArrowUp />
                                                </button>
                                                <button type="button" onClick={handleDecrement}>
                                                    <ArrowDown />
                                                </button>
                                            </div>
                                        </div>
                                        <div className="relative">
                                            <label htmlFor="time" className="block text-sm font-normal">
                                                End Time
                                            </label>
                                            <Input
                                                id="endtime"
                                                type="text"
                                                value={endTime}
                                                onChange={(e) => setEndTime(e.target.value)}
                                                className="h-[42px] w-full bg-[#EEEEEE] border text-[16px] border-[#BBBBBB] mt-[12px]"
                                            />
                                            <div className="absolute top-[42px] right-2 flex flex-col items-center gap-[3px]">
                                                <button type="button" onClick={handleIncrement1}>
                                                    <ArrowUp />
                                                </button>
                                                <button type="button" onClick={handleDecrement1}>
                                                    <ArrowDown />
                                                </button>
                                            </div>
                                        </div>
                                        <div className="col-span-2">
                                            <label htmlFor="">Work Week</label>
                                            <Select onValueChange={(value) => setWorkWeek(value)}>
                                                <SelectTrigger className="w-full h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[3px] flex items-center justify-between px-3 [&>svg]:hidden [&>span.custom-arrow>svg]:block">
                                                    <SelectValue placeholder="Select Work Week" />
                                                    <span className="custom-arrow">
                                                        <DropDownArrow />
                                                    </span>
                                                </SelectTrigger>

                                                <SelectContent>
                                                    {workWeekOptions.map((option, index) => (
                                                        <SelectItem key={index} value={option}>
                                                            {option}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>


                                        <div className='col-span-2'>
                                            <label htmlFor="">Repeat</label>
                                            <Select onValueChange={(value) => setRepeat(value)}>
                                                <SelectTrigger className="w-full h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[3px] flex items-center justify-between px-3 [&>svg]:hidden [&>span.custom-arrow>svg]:block">
                                                    <SelectValue placeholder="Select Repeat Options Here" />
                                                    <span className="custom-arrow">
                                                        <DropDownArrow />
                                                    </span>
                                                </SelectTrigger>

                                                <SelectContent>
                                                    {repeatOptions.map((option, index) => (
                                                        <SelectItem key={index} value={option}>
                                                            {option}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className='col-span-2'>
                                            <label htmlFor="">Time Zone</label>
                                            <Select onValueChange={(value) => setTimeZone(value)}>
                                                <SelectTrigger className="w-full h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[3px] flex items-center justify-between px-3 [&>svg]:hidden [&>span.custom-arrow>svg]:block">
                                                    <SelectValue placeholder="Select Time Zone Here" />
                                                    <span className="custom-arrow">
                                                        <DropDownArrow />
                                                    </span>
                                                </SelectTrigger>

                                                <SelectContent>
                                                    {timeZoneOptions.map((option, index) => (
                                                        <SelectItem key={index} value={option}>
                                                            {option}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className='col-span-2'>
                                            <label htmlFor="">Commute Time Baseline</label>
                                            <Select onValueChange={(value) => setCommuteTime(value)}>
                                                <SelectTrigger className="w-full h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[3px] flex items-center justify-between px-3 [&>svg]:hidden [&>span.custom-arrow>svg]:block">
                                                    <SelectValue placeholder="Select Time Baseline" />
                                                    <span className="custom-arrow">
                                                        <DropDownArrow />
                                                    </span>
                                                </SelectTrigger>

                                                <SelectContent>
                                                    {commuteTimeOptions.map((option, index) => (
                                                        <SelectItem key={index} value={option}>
                                                            {option}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className='col-span-2'>
                                            <label htmlFor="">Reoccuring break</label>
                                            <div className='flex items-center gap-[10px]'>
                                                <Input checked={isReoccuringBreak}
                                                    onChange={(e) => setIsReoccuringBreak(e.target.checked)} type='checkbox' className='h-[20px] w-[20px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' />
                                                <p className='text-[16px] font-normal text-[#666666] mt-[12px]'>Enable Google Calendar Sync</p>
                                            </div>
                                        </div>
                                        <div className='flex items-center gap-[10px]'>
                                            <Input checked={isSyncToGoogle}
                                                onChange={(e) => setIsSyncToGoogle(e.target.checked)} type='checkbox' className='h-[20px] w-[20px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' />
                                            <p className='text-[16px] font-normal text-[#666666] mt-[12px]'>Sync to Google</p>
                                        </div>
                                        <div className=''>
                                            <Select onValueChange={(value) => setSyncEmailType(value)} value={syncEmailType} >
                                                <SelectTrigger className="w-full h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[3px] flex items-center justify-between px-3 [&>svg]:hidden [&>span.custom-arrow>svg]:block">
                                                    <SelectValue placeholder="Both" />
                                                    <span className="custom-arrow">
                                                        <DropDownArrow />
                                                    </span>
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="primary">Primary Email</SelectItem>
                                                    <SelectItem value="secondary">Secondary Email</SelectItem>
                                                    <SelectItem value="both">Both</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="vendor" className='border-none'>
                        <AccordionTrigger className='px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] text-[#4290E9] text-[18px] font-[600] uppercase [&>svg]:text-[#4290E9]  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current'>VENDOR RATE SETTINGS</AccordionTrigger>
                        <AccordionContent className="grid gap-4">
                            <div className='w-full flex flex-col items-center'>
                                <div className='w-full md:w-[410px] py-[32px] px-[10px] md:px-0 flex justify-center flex-col gap-[16px] text-[#424242] text-[14px] font-[400]'>
                                    <div className='grid grid-cols-2 gap-[16px] py-[32px]'>
                                        <div className='col-span-2'>
                                            <p className='text-sm font-normal text-[#666666]'>Set rate for all vendors commute reimbursement value.</p>
                                        </div>
                                        <div className='col-span-2'>
                                            <div>
                                                <Label htmlFor="">Payment per kilometer</Label>
                                                <Input value={paymentPerKm}
                                                    onChange={(e) => setPaymentPerKm(e.target.value)} className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="service" className='border-none'>
                        <AccordionTrigger className='px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] text-[#4290E9] text-[18px] font-[600] uppercase [&>svg]:text-[#4290E9]  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current'>SERVICE AREA</AccordionTrigger>
                        <AccordionContent className="grid gap-4">
                            <div className='w-full flex flex-col items-center'>
                                <div className='w-full flex justify-center flex-col'>
                                    <div className='w-full h-[200px] md:h-[560px]'>
                                        <iframe
                                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d83357.52320128103!2d-123.04024198044628!3d49.23995664757976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x548677a8219c8373%3A0xdd0a72738752b169!2sBurnaby%2C%20BC%2C%20Canada!5e0!3m2!1sen!2s!4v1748548645299!5m2!1sen!2s"
                                            width="100%"
                                            height="100%"
                                            allowFullScreen
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                            className="border-0"
                                            title="Google Map - Burnaby, BC"
                                        ></iframe>
                                    </div>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="order" className='border-none'>
                        <AccordionTrigger className='px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] text-[#4290E9] text-[18px] font-[600] uppercase [&>svg]:text-[#4290E9]  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current'>ORDER FORM</AccordionTrigger>
                        <AccordionContent className="grid gap-4">
                            <div className='w-full flex flex-col items-center'>
                                <div className='w-full md:w-[410px] py-[32px] px-[10px] md:px-0 flex justify-center flex-col gap-[16px] text-[#424242] text-[14px] font-[400]'>
                                    <div className='grid grid-cols-2 gap-[32px]'>
                                        <div className='col-span-2'>
                                            <label htmlFor="" className='text-[16px] font-normal text-[#666666]'>Full Page Order Form</label>
                                            <div className="relative mt-[12px]">
                                                <Input
                                                    id="order-link"
                                                    type="text"
                                                    className="h-[42px] w-full bg-[#EEEEEE] border border-[#BBBBBB] px-4 pr-10 text-sm"
                                                    value={orderLink}
                                                    onChange={(e) => setOrderLink(e.target.value)}
                                                    placeholder="bcfloorplans.tojuco.com/v/id#22718"
                                                />

                                                <button
                                                    type="button"
                                                    onClick={handleCopy}
                                                    className="absolute right-3 top-1/2 -translate-y-1/2"
                                                >
                                                    <Copy className="text-[#4290E9] w-5 h-5" />
                                                </button>
                                            </div>
                                            <p className='text-xs font-normal text-[#666666] mt-[6px]'>Copy and paste the URL to a link or button on your business website to integrate BCFP services to your page.</p>
                                        </div>
                                        <div className="col-span-2">
                                            <div className="flex items-center justify-between">
                                                <label htmlFor="" className="text-[16px] font-normal text-[#666666]">
                                                    iFrame Code Order Form
                                                </label>
                                                <p
                                                    onClick={handleCopy2}
                                                    className="text-[#6BAE41] font-semibold text-base font-raleway cursor-pointer"
                                                >
                                                    Copy
                                                </p>
                                            </div>

                                            <textarea
                                                className="h-[200px] w-full p-3 rounded-[6px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                                                value={iframeCode}
                                                onChange={(e) => setIframeCode(e.target.value)}
                                                placeholder='<iframe src="gre_iframe.html" style="height:auto;width:auto;" title="BC Floor Plans"></iframe>'
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="payment" className='border-none'>
                        <AccordionTrigger className='px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] text-[#4290E9] text-[18px] font-[600] uppercase [&>svg]:text-[#4290E9]  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current'>PAYMENT</AccordionTrigger>
                        <AccordionContent className="grid gap-4">
                            <div className='w-full flex flex-col items-center'>
                                <div className='w-full md:w-[410px] py-[32px] px-[10px] md:px-0 flex justify-center flex-col gap-[16px] text-[#424242] text-[14px] font-[400]'>
                                    <div className='grid grid-cols-2 gap-[32px]'>
                                        <div className="col-span-2">
                                            <div className="flex flex-col gap-y-[16px] text-sm font-normal text-[#7D7D7D]">

                                                <div>
                                                    <p className="font-bold">
                                                        {planName} <span className="font-normal">({billingCycle})</span>
                                                    </p>
                                                    <p>{seats} Seats</p>
                                                    <p>Joined: {joinDate}</p>
                                                </div>

                                                <div className="flex items-center gap-x-1">
                                                    <p>Add additional</p>
                                                    <Link href="" className="text-[#4290E9] font-bold underline">
                                                        SEATS
                                                    </Link>
                                                </div>

                                            </div>
                                        </div>

                                        <div className="col-span-2">
                                            <div className='flex items-center justify-between'>
                                                <p className='font-bold text-sm text-[#666666]'>Cards</p>
                                                <div className='flex items-center gap-x-[10px]'>
                                                    <p className='text-base font-semibold font-raleway text-[#6BAE41]'>Add</p>
                                                    <Plus className='w-[18px] h-[18px] bg-[#6BAE41] text-white rounded-sm cursor-pointer' onClick={() => setOpenPaymentDialog(true)} />
                                                </div>
                                                <PaymentDialog
                                                    open={openPaymentDialog}
                                                    setOpen={setOpenPaymentDialog}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-span-2">
                                            {cards.map((card) => (
                                                <div key={card.id} className='flex flex-col gap-y-3 mt-2'>
                                                    <div
                                                        className="flex justify-between items-center w-full text-[16px] font-normal text-[#666666]"
                                                    >
                                                        <div className='basis-[60%] flex items-center justify-between w-full gap-x-2.5'>
                                                            <p className="text-[#4290E9]">{card.brand}</p>
                                                            <p>{card.last4} **** **** ****</p>
                                                        </div>
                                                        <div className="basis-[40%] w-full flex gap-x-4 items-center justify-end">
                                                            {card.isPrimary && (
                                                                <span className="text-sm font-normal text-[#666666]">Primary</span>
                                                            )}
                                                            <X onClick={() => removeCard(card.id)}
                                                                className="text-[#E06D5E] w-6 h-6 cursor-pointer hover:scale-110 transition-transform" />
                                                        </div>
                                                    </div>
                                                    <hr />
                                                </div>
                                            ))}

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="account" className='border-none'>
                        <AccordionTrigger className='px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] text-[#4290E9] text-[18px] font-[600] uppercase [&>svg]:text-[#4290E9]  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current'>ACCOUNT MANAGEMENT</AccordionTrigger>
                        <AccordionContent className="grid gap-4">
                            <div className='w-full flex flex-col items-center'>
                                <div className='w-full md:w-[410px] py-[32px] px-[10px] md:px-0 flex justify-center flex-col gap-[16px] text-[#424242] text-[14px] font-[400]'>
                                    <div className='grid grid-cols-2 gap-[16px]'>
                                        <div className='col-span-2'>
                                            <label htmlFor="">Password Change</label>
                                            <div className="flex items-center bg-gray-100 border border-[#A8A8A8] rounded-[8px] shadow-inner w-full h-10 overflow-hidden mt-[12px]">
                                                <input
                                                    type="password"
                                                    id="password"
                                                    value={password}
                                                    onChange={(e) => setPassword(e.target.value)}
                                                    className="bg-[#EEEEEE] text-[16px] font-medium w-full h-full px-4 focus:outline-none"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={handleReset}
                                                    className="px-4 bg-[#E4E4E4] text-base font-normal w-[94px] h-full text-[#7D7D7D] border-l border-[#A8A8A8]"
                                                >
                                                    Reset
                                                </button>
                                            </div>
                                        </div>
                                        <hr className='bg-[#666666] col-span-2' />
                                    </div>
                                    <div className='flex items-center justify-center'>
                                        <button
                                            type="button"
                                            onClick={() => setOpenCloseDialog(true)}
                                            className="px-4 font-raleway py-2 bg-white text-sm font-semibold h-full w-[130px] text-[#E06D5E] border border-[#E06D5E]"
                                        >
                                            Close Account
                                        </button>
                                        <CloseDialog
                                            open={openCloseDialog}
                                            setOpen={setOpenCloseDialog}
                                            onConfirm={confirmAndExecute}
                                        />
                                    </div>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </form>
        </div>
    )
}

export default GlobalSettings