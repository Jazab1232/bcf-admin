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
} from "@/components/ui/alert-dialog"
import { X } from "lucide-react"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import { toast } from "sonner"
import { CreateCategory } from "@/app/dashboard/services/services"
import { CategoriesData } from "@/app/dashboard/services/create/page"

type Props = {
    open: boolean
    setOpen: (value: boolean) => void
    onSuccess?: () => void;
      setCategoriesData: React.Dispatch<React.SetStateAction<CategoriesData[] | null>>;
}
const CategoryDialog: React.FC<Props> = ({
    open,
    setOpen,
    setCategoriesData
}) => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
    const handleSubmit = async () => {
        try {
            const token = localStorage.getItem("token") || "";
            const payload = {
                description,
                name
            };
            const result = await CreateCategory(payload, token);
            if (result.status) {
                toast.success("Listings created successfully");
                console.log("User created successfully:", result);
                setOpen(false)
                setCategoriesData((prev) => [...(prev || []), result.data]);

            }


        } catch (error) {
            console.log("Raw error:", error);
            setFieldErrors({});
            const apiError = error as {
                message?: string;
                errors?: Record<string, string[]>;
            };

            if (apiError.errors && typeof apiError.errors === "object") {
                const normalizedErrors: Record<string, string[]> = {};

                Object.entries(apiError.errors).forEach(([key, messages]) => {
                    const normalizedKey = key.split(".")[0];
                    if (!normalizedErrors[normalizedKey]) {
                        normalizedErrors[normalizedKey] = [];
                    }
                    normalizedErrors[normalizedKey].push(...messages);
                });

                setFieldErrors(normalizedErrors);

                const firstError = Object.values(normalizedErrors).flat()[0];
                toast.error(firstError || "Validation error");
            } else if (error instanceof Error) {
                toast.error(error.message);
            } else {
                toast.error("Failed to submit user data");
            }
        }
    };
    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogContent className="w-[320px] md:w-[416px] rounded-[8px] p-4 md:p-6 gap-[10px] font-alexandria">
                <AlertDialogHeader>
                    <AlertDialogTitle className="flex items-center justify-between text-[#4290E9] text-[18px] font-[600]">
                        Add New Service Category
                        <AlertDialogCancel className="border-none !shadow-none">
                            <X className="!w-[20px] !h-[20px] cursor-pointer text-[#7D7D7D]" />
                        </AlertDialogCancel>
                    </AlertDialogTitle>
                </AlertDialogHeader>
                <div className="flex flex-col gap-y-4">
                    <hr className="w-full h-[1px] text-[#BBBBBB]" />
                    <div className='grid grid-cols-1 gap-[16px] text-sm font-normal text-[#424242]'>
                        <div className=''>
                            <label htmlFor="">Title</label>
                            <Input
                                value={name}
                                onChange={(e) => { setName(e.target.value) }}
                                className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[10px]'
                                type="text"
                                placeholder="Property Inspections"
                            />
                            {fieldErrors.title && <p className='text-red-500 text-[10px] mt-1'>{fieldErrors.title[0]}</p>}
                        </div>
                        <div className=''>
                            <Textarea value={description} onChange={(e) => { setDescription(e.target.value) }} className="h-[212px] bg-[#EEEEEE] resize-none" />
                            {fieldErrors.description && <p className='text-red-500 text-[10px] mt-1'>{fieldErrors.description[0]}</p>}
                        </div>

                    </div>
                    <hr className="w-full h-[1px] text-[#BBBBBB]" />
                    <AlertDialogFooter className="flex flex-col md:flex-row md:justify-between gap-[5px]  mt-2 font-alexandria">
                        <AlertDialogCancel className="bg-white w-full md:w-[170px] h-[44px] text-[20px] font-[400] border border-[#0078D4] text-[#0078D4] hover:bg-[#f1f8ff]">
                            Cancel
                        </AlertDialogCancel>
                        <button
                            onClick={handleSubmit}
                            className="bg-[#4290E9] cursor-pointer text-white hover:bg-[#005fb8] w-full md:w-[170px] h-[44px] font-[400] text-[20px] rounded"
                        >
                            Add
                        </button>

                    </AlertDialogFooter>
                </div>
            </AlertDialogContent>
        </AlertDialog >
    )
}

export default CategoryDialog
