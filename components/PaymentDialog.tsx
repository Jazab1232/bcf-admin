// components/ConfirmationDialog.tsx
"use client"

import React, { useState } from "react"
import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogCancel,
    AlertDialogFooter,
    AlertDialogAction,
} from "@/components/ui/alert-dialog"
import { X } from "lucide-react"
import { Input } from "./ui/input"

type Props = {
    open: boolean
    setOpen: (value: boolean) => void
}

const PaymentDialog: React.FC<Props> = ({
    open,
    setOpen,
}) => {
    const [cardNumber, setCardNumber] = useState("")
    const [expiryDate, setExpiryDate] = useState("")
    const [cvc, setCvc] = useState("")
    const [nameOnCard, setNameOnCard] = useState("")
    const [isPrimary, setIsPrimary] = useState(false)

    const handleAddCard = () => {
        // Example payload
        const newCard = {
            cardNumber,
            expiryDate,
            cvc,
            nameOnCard,
            isPrimary,
        }

        console.log("Card Added:", newCard)

        // You can add API logic here...

        // Close dialog after adding
        setOpen(false)

        // Reset fields if needed
        setCardNumber("")
        setExpiryDate("")
        setCvc("")
        setNameOnCard("")
        setIsPrimary(false)
    }
    const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target.value.replace(/[^0-9]/g, "").slice(0, 16); // Only digits, max 16

        const formatted = input.match(/.{1,4}/g)?.join("-") || input;

        setCardNumber(formatted);
    };
    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogContent className="w-[320px] md:w-[416px] rounded-[8px] p-4 md:p-6 gap-[10px] font-alexandria">
                <AlertDialogHeader>
                    <AlertDialogTitle className="flex items-center justify-between text-[#4290E9] text-[18px] font-[600]">
                        PAYMENT CARD
                        <AlertDialogCancel className="border-none !shadow-none">
                            <X className="!w-[20px] !h-[20px] cursor-pointer text-[#7D7D7D]" />
                        </AlertDialogCancel>
                    </AlertDialogTitle>
                </AlertDialogHeader>
                <div className="flex flex-col gap-y-4">
                    <hr className="w-full h-[1px] text-[#BBBBBB]" />
                    <div className='grid grid-cols-2 gap-[16px] text-sm font-normal text-[#424242]'>
                        <div className='col-span-2'>
                            <label htmlFor="">Card Number</label>
                            <Input
                                value={cardNumber}
                                onChange={handleCardNumberChange}
                                className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]'
                                type="text"
                                inputMode="numeric"
                                placeholder="1234-5678-9012-3456"
                            />
                        </div>

                        <div>
                            <label htmlFor="">Expiry Date</label>
                            <Input
                                value={expiryDate}
                                onChange={(e) => {
                                    let value = e.target.value.replace(/\D/g, ""); // Remove non-digits
                                    if (value.length > 2) {
                                        value = value.slice(0, 2) + "/" + value.slice(2, 4);
                                    }
                                    setExpiryDate(value.slice(0, 5)); // Limit to 5 characters: MM/YY
                                }}
                                className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]'
                                type="text"
                                placeholder='11/28'
                            />
                        </div>
                        <div>
                            <label htmlFor="">CVC</label>
                            <Input value={cvc}
                                onChange={(e) => setCvc(e.target.value)} className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]' type="text" />
                        </div>
                        <div className='col-span-2'>
                            <label htmlFor="">Name On Card</label>
                            <Input value={nameOnCard}
                                onChange={(e) => setNameOnCard(e.target.value)} className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]' type="text" />
                        </div>
                        <div className='flex items-center gap-[10px]'>
                            <Input
                                checked={isPrimary}
                                onChange={(e) => setIsPrimary(e.target.checked)} type='checkbox' className='h-[20px] w-[20px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' />
                            <p className='text-[16px] font-normal text-[#666666] mt-[12px]'>Primary Card</p>
                        </div>
                    </div>
                    <hr className="w-full h-[1px] text-[#BBBBBB]" />
                    <AlertDialogFooter className="flex flex-col md:flex-row md:justify-between gap-[5px]  mt-2 font-alexandria">
                        <AlertDialogCancel className="bg-white w-full md:w-[170px] h-[44px] text-[20px] font-[400] border border-[#0078D4] text-[#0078D4] hover:bg-[#f1f8ff]">
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction onClick={handleAddCard}
                            className="bg-[#4290E9] text-white hover:bg-[#005fb8] w-full  md:w-[170px] h-[44px] font-[400] text-[20px]"
                        >
                            Add
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </div>
            </AlertDialogContent>
        </AlertDialog>
    )
}

export default PaymentDialog
