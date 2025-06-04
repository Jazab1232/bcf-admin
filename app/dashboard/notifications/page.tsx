"use client";
import React, { useState } from 'react'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import BillingDialog from '@/components/BillingDialog';
import DropdownActions from '@/components/DropdownActions';


const billings = [
    {
        createdby: "Kira Kiravarga",
        Subject: "Standard Photos (20)",
        Address: "1212 Hotel Avenue, New Westminister, BC",
        added: "Mar 14, 2025 05:29 AM",
    },
    {
        createdby: "Aidan Golding",
        Subject: "Standard Photos (30)",
        Address: "1212 Hotel Avenue, New Westminister, BC",
        added: "Mar 14, 2025 05:29 AM",
    },
    {
        createdby: "Al Sorensen",
        Subject: "Standard Photos (20)",
        Address: "1212 Hotel Avenue, New Westminister, BC",
        added: "Mar 14, 2025 05:29 AM",
    },
    {
        createdby: "Janet Janetson",
        Subject: "3D Floor Plans",
        Address: "1212 Hotel Avenue, New Westminister, BC",
        added: "Mar 14, 2025 05:29 AM",
    },
    {
        createdby: "Grayden Grayson",
        Subject: "Commute Payout",
        Address: "1212 Hotel Avenue, New Westminister, BC",
        added: "Mar 14, 2025 05:29 AM",
    },
    {
        createdby: "Test Agent",
        Subject: "Standard Photos (30)",
        Address: "1212 Hotel Avenue, New Westminister, BC",
        added: "Mar 14, 2025 05:29 AM",
    },
    {
        createdby: "Kira Kiravarga",
        Subject: "Standard Photos (30)",
        Address: "1212 Hotel Avenue, New Westminister, BC",
        added: "Mar 14, 2025 05:29 AM",
    },
]


const Page = () => {
    const [confirmOpen, setConfirmOpen] = useState(false)
      const [pendingAction, setPendingAction] = useState<(() => void) | null>(null)
      const [showAgain, setShowAgain] = useState(true)

      const confirmAndExecute = () => {
        pendingAction?.()
        setPendingAction(null)
    }
    
      
    // const handleQuickView = () => {
    //     setShowCard(true);
    // };
    const options = [
        { label: "Edit", onClick: () => console.log("Edit clicked") },
        // {
        //     label: "Quick View", onClick: () => {
        //         handleQuickView()
        //         setType("listing")
        //     }
        // },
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
                <p className='text-[16px] md:text-[24px] font-[400]  text-[#4290E9]'>Notifications</p>
                    <Select onValueChange={(value) => console.log(value)} >
                        <SelectTrigger className="w-[174px]  h-[42px] bg-[#EEEEEE] text-[#666666] border-[1px] border-[#BBBBBB] [&>svg]:text-[#4290E9] [&>svg]:opacity-100">
                            <SelectValue placeholder="All Invoices" />
                        </SelectTrigger>
                        <SelectContent className='bg-[#EEEEEE] rounded-none w-full py-[12px] text-[#666666]'>
                            <SelectItem value="allinvoices" className='p-0 px-[16px] mb-[9px]  hover:!bg-transparent focus:!bg-transparent !bg-transparent cursor-pointer'>All Invoices</SelectItem>
                            <SelectItem value="Unpaid" className='p-0 px-[16px] mb-[9px] hover:!bg-transparent focus:!bg-transparent !bg-transparent cursor-pointer'>Unpaid</SelectItem>
                            <SelectItem value="townhouse" className='p-0 px-[16px]  hover:!bg-transparent focus:!bg-transparent !bg-transparent cursor-pointer'>Draft</SelectItem>
                        </SelectContent>
                    </Select>
            </div>
            <div className="w-full relative">
                <Table className='font-alexandria px-0 overflow-x-auto whitespace-nowrap'>
                    <TableHeader >
                        <TableRow className='bg-[#E4E4E4] font-alexandria h-[54px] hover:bg-[#E4E4E4]'>
                            <TableHead className="text-[14px] font-[700] text-[#666666]">Created By</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#666666]">Subject</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#666666]">Address</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#666666] ">Added</TableHead>
                            <TableHead className="text-[14px] font-[700] text-[#666666]"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {billings.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5}>No billings available.</TableCell>
                            </TableRow>
                        ) : (
                            billings.map((billing, i) => (
                                <TableRow key={i} >
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#4290E9] cursor-pointer" onClick={()=>{setConfirmOpen(true)}}>{billing.createdby}</TableCell>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#7D7D7D] ">{billing.Subject}</TableCell>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#7D7D7D]">{billing.Address}</TableCell>
                                    <TableCell className="text-[15px] py-[19px] font-[400] text-[#7D7D7D]">{billing.added}</TableCell>
                                    <TableCell className='text-center'><DropdownActions options={options} /></TableCell>
                                </TableRow>
                            ))
                        )}

                    </TableBody>
                </Table>

            </div>
            <BillingDialog
             open={confirmOpen}
                setOpen={setConfirmOpen}
                onConfirm={confirmAndExecute}
                showAgain={showAgain}
                toggleShowAgain={() => setShowAgain(!showAgain)}
                />
        </div >
    )
}

export default Page