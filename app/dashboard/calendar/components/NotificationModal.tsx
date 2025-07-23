"use client"
import { Editor } from '@tinymce/tinymce-react';
import React, { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Minus, Plus, X } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import WarningIcon, { DropDownArrow } from "@/components/Icons"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { GetUser } from "../../orders/orders"
import { SaveModal } from "@/components/SaveModal"
const templateOptions = [
    { id: 'schedule_change', name: 'Schedule Change' },
    { id: 'vendor_update', name: 'Vendor Update' },
    { id: 'agent_assignment', name: 'Agent Assignment' },
    { id: 'service_update', name: 'Service Update' },
    { id: 'property_change', name: 'Property Change' },
];
type CoAgent = {
    name: string;
    email: string;
    primary_phone?: string;
    split?: string;
    percentage?: number;
};
type Props = {
    open: boolean
    setOpen: (value: boolean) => void
    showAgentModal?: boolean
    setShowAgentModal?: (value: boolean) => void
    showVendorModal?: boolean
    setShowVendorModal?: (value: boolean) => void
    bothSelected: boolean;
    vendorSelected?: boolean;
    setAgentChecked?: (value: boolean) => void
    setVendorChecked?: (value: boolean) => void
}

const NotificationModal: React.FC<Props> = ({
    open,
    setOpen,
    showAgentModal,
    setShowAgentModal,
    showVendorModal,
    setShowVendorModal,
    vendorSelected,
    bothSelected,
    setAgentChecked,
    setVendorChecked
}) => {
    const [selectedAgentTemplate, setSelectedAgentTemplate] = useState<string>("");
    const [selectedVendorTemplate, setSelectedVendorTemplate] = useState<string>("");
    const [descriptionAgent, setDescriptionAgent] = useState('');
    const [descriptionVendor, setDescriptionVendor] = useState('');
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [openSave, setOpenSave] = useState(false);
    const [openAddCoAgentDialog, setOpenAddCoAgentDialog] = useState(false);
    const [coAgentEmail, setCoAgentEmail] = useState("");
    const [adminEmail, setAdminEmail] = useState("");
    const [coAgents, setCoAgents] = useState<CoAgent[]>([]);
    const [draftCoAgents, setDraftCoAgents] = useState<typeof coAgents>([]);
    const [coAgentEmailVendor, setCoAgentEmailVendor] = useState("");
    const [adminEmailVendor, setAdminEmailVendor] = useState("");
    const [coAgentsVendor, setCoAgentsVendor] = useState<CoAgent[]>([]);
    const [draftCoAgentsVendor, setDraftCoAgentsVendor] = useState<typeof coAgentsVendor>([]);
    //const bothSelected = !!showAgentModal && !!vendorSelected;
    useEffect(() => {
        if (openAddCoAgentDialog) {
            const token = localStorage.getItem("token");

            if (!token) {
                console.log("Token not found.");
                return;
            }

            GetUser(token)
                .then((res) => {
                    setAdminEmail(res?.data?.email || "");
                    setAdminEmailVendor(res?.data?.email || "");
                })
                .catch((err) => console.log("Error fetching data:", err.message));
        }
    }, [openAddCoAgentDialog]);
    const handleNext = () => {
        setShowAgentModal?.(false)
        setShowVendorModal?.(true)
    }

    const handleSave = () => {
        setAgentChecked?.(false);
        setVendorChecked?.(false);
        setCoAgents([]);
        setDraftCoAgents([]);
        setCoAgentsVendor([]);
        setDraftCoAgentsVendor([]);
        setDescriptionAgent('');
        setDescriptionVendor('');
        setSelectedAgentTemplate('');
        setSelectedVendorTemplate('');
        setCoAgentEmail('');
        setCoAgentEmailVendor('');
        setAdminEmail('');
        setAdminEmailVendor('');
        setShowConfirmation(true);
    }
    const handleOkClick = () => {
        setShowConfirmation(false);
        setShowAgentModal?.(false)
        setShowVendorModal?.(false)
        setOpen(false);
        setOpenSave(true);
    }
    const handleClose = () => {
        setAgentChecked?.(false);
        setVendorChecked?.(false);
        setCoAgents([]);
        setDraftCoAgents([]);
        setCoAgentsVendor([]);
        setDraftCoAgentsVendor([]);
        setDescriptionAgent('');
        setDescriptionVendor('');
        setSelectedAgentTemplate('');
        setSelectedVendorTemplate('');
        setCoAgentEmail('');
        setCoAgentEmailVendor('');
        setAdminEmail('');
        setAdminEmailVendor('');
        setShowAgentModal?.(false)
        setShowVendorModal?.(false)
        setOpen(false)
    }
    const handleBack = () => {
        setShowAgentModal?.(true);
        setShowVendorModal?.(false);
    };
    const handleOpenAddCoAgentDialog = () => {
        setDraftCoAgents(coAgents);         // clear input
        setOpenAddCoAgentDialog(true);
    };
    const removeAdmin = () => setAdminEmail("");
    const handleAdd = () => {
        const email = coAgentEmail.trim();

        // ✅ Don't proceed if email is empty or invalid
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            toast.error("Please enter a valid email.");
            return;
        }
        const extractedName = email.split('@')[0];

        const newAgent = {
            email,
            name: extractedName,
        };

        setDraftCoAgents(prev => [...prev, newAgent]);
        setCoAgentEmail('');
    };
    const handleRemove = (index: number) => {
        setDraftCoAgents((prev) => prev.filter((_, i) => i !== index));
    };
    const handleRemoveCoAgent = (index: number) => {
        const updated = [...coAgents];
        updated.splice(index, 1);
        setCoAgents(updated);
    };
    const handleOpenAddCoAgentDialog1 = () => {
        setDraftCoAgentsVendor(coAgentsVendor);         // clear input
        setOpenAddCoAgentDialog(true);
    };
    const removeAdmin1 = () => setAdminEmailVendor("");
    const handleAdd1 = () => {
        const email = coAgentEmailVendor.trim();

        // ✅ Don't proceed if email is empty or invalid
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            toast.error("Please enter a valid email.");
            return;
        }
        const extractedName = email.split('@')[0];

        const newAgent = {
            email,
            name: extractedName,
        };

        setDraftCoAgentsVendor(prev => [...prev, newAgent]);
        setCoAgentEmailVendor('');
    };
    const handleRemove1 = (index: number) => {
        setDraftCoAgentsVendor((prev) => prev.filter((_, i) => i !== index));
    };
    const handleRemoveCoAgent1 = (index: number) => {
        const updated = [...coAgentsVendor];
        updated.splice(index, 1);
        setCoAgentsVendor(updated);
    };
    console.log("ShowAgent", showAgentModal);
    console.log("ShowVendor", showVendorModal);
    console.log("BothSelected", bothSelected);
    console.log("VendorSelected", vendorSelected);
    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogContent className="w-[730px] max-w-[730px] max-h-[650px] rounded-[8px] font-alexandria gap-y-3 overflow-y-auto">
                <AlertDialogHeader>
                    <AlertDialogTitle className="text-[#4290E9] flex items-center justify-between text-[18px] uppercase font-semibold border-b border-[#E4E4E4] pb-2">
                        Edit Notification
                        <Button onClick={handleClose} className="bg-transparent hover:bg-transparent shadow-none">
                            <X className="!w-[20px] !h-[20px] cursor-pointer text-[#7D7D7D]" />
                        </Button>
                    </AlertDialogTitle>
                </AlertDialogHeader>
                <div className="text-[#666666] text-[16px] font-[400]">
                    {showAgentModal && <p>Choose Template: Agents</p>}
                    {showVendorModal && <p>Choose Template: Vendors</p>}
                </div>
                <div className="text-[#424242] text-[14px] font-[400]">
                    {showAgentModal && <p>Agent Notification</p>}
                    {showVendorModal && <p>Vendor Notification</p>}
                </div>
                {showAgentModal && (
                    <Select
                        value={selectedAgentTemplate}
                        onValueChange={(val) => setSelectedAgentTemplate(val)}
                    >
                        <SelectTrigger className="h-[42px] w-[340px] bg-[#EEEEEE] text-[#666666] border-[1px] border-[#BBBBBB] [&>svg]:hidden [&>span.custom-arrow>svg]:block">
                            <SelectValue placeholder="Select a template type" />
                            <span className="custom-arrow">
                                <DropDownArrow />
                            </span>
                        </SelectTrigger>
                        <SelectContent>
                            {templateOptions.map((option) => (
                                <SelectItem key={option.id} value={option.id}>
                                    {option.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                )}
                {showVendorModal && (
                    <Select
                        value={selectedVendorTemplate}
                        onValueChange={(val) => setSelectedVendorTemplate(val)}
                    >
                        <SelectTrigger className="h-[42px] w-[340px] bg-[#EEEEEE] text-[#666666] border-[1px] border-[#BBBBBB] [&>svg]:hidden [&>span.custom-arrow>svg]:block">
                            <SelectValue placeholder="Select a template type" />
                            <span className="custom-arrow">
                                <DropDownArrow />
                            </span>
                        </SelectTrigger>
                        <SelectContent>
                            {templateOptions.map((option) => (
                                <SelectItem key={option.id} value={option.id}>
                                    {option.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                )}
                {showAgentModal && (
                    <Editor
                        value={descriptionAgent}
                        apiKey="sxjize39b96uy9jhhr4bta6juy6uqql2so8mkvgxhwp0x96l"
                        init={{
                            height: 300,
                            zindex: 99999999,
                            //dropdown_parent: document.body,
                            placeholder: 'Start typing your content here...',
                            plugins: [
                                'anchor', 'autolink', 'charmap', 'codesample', 'emoticons',
                                'image', 'link', 'lists', 'media', 'searchreplace',
                                'table', 'visualblocks', 'wordcount'
                            ],
                            fontsize_formats: '8pt 10pt 12pt 14pt 18pt 24pt 36pt',
                            toolbar: 'undo redo | blocks fontselect fontsize | bold italic underline strikethrough | link image media table | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat',
                            font_family_formats: `
      Arial=arial,helvetica,sans-serif;
      Roboto=Roboto,sans-serif;
      Poppins=Poppins,sans-serif;
    `
                        }}
                        onEditorChange={(newContent) => setDescriptionAgent(newContent)}
                    />

                )}
                {showVendorModal && (
                    <Editor
                        value={descriptionVendor}
                        apiKey="sxjize39b96uy9jhhr4bta6juy6uqql2so8mkvgxhwp0x96l"
                        init={{
                            placeholder: 'Start typing your content here...',
                            plugins: [
                                'anchor', 'autolink', 'charmap', 'codesample', 'emoticons', 'image', 'link', 'lists', 'media', 'searchreplace', 'table', 'visualblocks', 'wordcount'
                                // REMOVE 'fontfamily'
                            ],
                            zindex: 9999,
                            fontsize_formats: '8pt 10pt 12pt 14pt 18pt 24pt 36pt',
                            toolbar: 'undo redo | blocks fontselect fontsize | bold italic underline strikethrough | link image media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat',
                            font_family_formats: `
Arial=arial,helvetica,sans-serif;
Courier New=courier new,courier,monospace;
Georgia=georgia,palatino,serif;
Tahoma=tahoma,arial,helvetica,sans-serif;
Times New Roman=times new roman,times,serif;
Verdana=verdana,geneva,sans-serif;
Roboto=Roboto,sans-serif;
Open Sans='Open Sans',sans-serif;
Lato=Lato,sans-serif;
Montserrat=Montserrat,sans-serif;
Poppins=Poppins,sans-serif;
Ubuntu=Ubuntu,sans-serif;
Comic Sans MS=comic sans ms,sans-serif;
`
                        }}
                        onEditorChange={(newContent) => setDescriptionVendor(newContent)}
                    />
                )}
                {showAgentModal && (
                    <div className="w-full mt-8">
                        <div className='flex items-center justify-between'>
                            <p className="text-[#424242] font-normal text-sm">CC</p>
                            <div className='flex items-center gap-x-[10px] cursor-pointer' onClick={handleOpenAddCoAgentDialog}>
                                <p className='text-base font-semibold font-raleway text-[#6BAE41]'>Add</p>
                                <Plus className='w-[18px] h-[18px] bg-[#6BAE41] text-white rounded-sm ' />
                            </div>
                            <AlertDialog open={openAddCoAgentDialog} onOpenChange={setOpenAddCoAgentDialog}>
                                <AlertDialogContent className="w-[320px] md:w-[470px] h-[360px] rounded-[8px] p-4 md:p-6 gap-[10px] font-alexandria overflow-y-auto">
                                    <AlertDialogHeader>
                                        <AlertDialogTitle className="flex items-center uppercase justify-between text-[#4290E9] text-[18px] font-[600]">
                                            CC
                                            <AlertDialogCancel onClick={(e) => {
                                                e.stopPropagation();
                                                setOpenAddCoAgentDialog(false);
                                                setCoAgentEmail("");
                                                setDraftCoAgents([]);
                                            }} className="border-none !shadow-none">
                                                <X className="!w-[20px] !h-[20px] cursor-pointer text-[#7D7D7D]" />
                                            </AlertDialogCancel>
                                        </AlertDialogTitle>
                                        <hr className="w-full h-[1px] text-[#BBBBBB]" />
                                    </AlertDialogHeader>

                                    <div className="flex flex-col " >
                                        <div onClick={(e) => e.stopPropagation()} className="flex flex-col gap-4">
                                            <form >
                                                <div className="flex flex-col gap-4">
                                                    {/* Admin Section */}
                                                    <div>
                                                        <div className="flex justify-between items-center mb-2">
                                                            <span className="text-base font-normal text-[#666666]">Admin</span>
                                                            <button
                                                                type='button'
                                                                className="flex items-center text-[#E06D5E] text-base font-semibold font-raleway"
                                                                onClick={removeAdmin}
                                                            >
                                                                Remove <Minus className='w-[18px] h-[18px] bg-[#E06D5E] text-white rounded-sm ml-[10px]' />
                                                            </button>
                                                        </div>
                                                        {adminEmail && (
                                                            <div
                                                                className="bg-[#E4E4E4] text-[#424242] w-fit flex items-center px-3 py-1 rounded-full text-sm"
                                                            >
                                                                {adminEmail}
                                                                <button
                                                                    type="button"
                                                                    className="ml-2 text-red-500"
                                                                    onClick={() => removeAdmin()}
                                                                >
                                                                    <X className="w-4 h-4" />
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* Co Agents Section */}
                                                    <div className="flex flex-col gap-2">
                                                        <div className="flex justify-between items-center">
                                                            <label className="text-base font-normal text-[#666666]">Co Agents</label>
                                                            <button
                                                                type="button"
                                                                className="flex items-center text-[#6BAE41] text-base font-semibold mt-1 font-raleway"
                                                                onClick={handleAdd}
                                                            >
                                                                Add
                                                                <Plus className="w-[18px] h-[18px] bg-[#6BAE41] text-white rounded-sm ml-[10px]" />
                                                            </button>
                                                        </div>

                                                        {/* 👇 Render added co-agents above the form fields */}
                                                        {draftCoAgents.length > 0 && (
                                                            <div className="flex flex-wrap gap-2 py-3">
                                                                {draftCoAgents.map((agent, index) => (
                                                                    <div
                                                                        key={index}
                                                                        className="bg-[#E4E4E4] text-[#424242] flex items-center px-3 py-1 rounded-full text-sm"
                                                                    >
                                                                        {agent.email} {agent.percentage !== undefined && `(${agent.percentage}%)`}
                                                                        <button
                                                                            type="button"
                                                                            className="ml-2 text-red-500"
                                                                            onClick={() => handleRemove(index)}
                                                                        >
                                                                            <X className="w-4 h-4" />
                                                                        </button>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}

                                                        <div className="grid grid-cols-2 w-full gap-x-2.5 text-[#666666]">
                                                            <div className="relative w-full col-span-2">
                                                                <label htmlFor="email" className="block text-sm font-normal">
                                                                    Email <span className="text-red-500">*</span>
                                                                </label>
                                                                <Input
                                                                    id="email"
                                                                    type="email"
                                                                    value={coAgentEmail}
                                                                    onChange={(e) => {
                                                                        setCoAgentEmail(e.target.value);
                                                                    }}
                                                                    className="h-[42px] w-full bg-[#EEEEEE] border text-[16px] border-[#BBBBBB] mt-[12px]"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>

                                                </div>
                                                <hr className="w-full h-[1px] text-[#BBBBBB] my-[16px]" />
                                                <AlertDialogFooter className="flex flex-col md:flex-row md:justify-center gap-[5px]  mt-2 font-alexandria">
                                                    <AlertDialogCancel onClick={(e) => {
                                                        e.stopPropagation();
                                                        setOpenAddCoAgentDialog(false);
                                                        setCoAgentEmail("");
                                                        setDraftCoAgents([]);
                                                    }} className="bg-white w-full md:w-[176px] h-[44px] text-[20px] font-[400] border border-[#0078D4] text-[#0078D4] hover:bg-[#f1f8ff]">
                                                        Cancel
                                                    </AlertDialogCancel>
                                                    <button
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.stopPropagation();

                                                            const email = coAgentEmail.trim();
                                                            const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
                                                            const needsToAdd = email !== '';

                                                            if (needsToAdd) {
                                                                if (!isValidEmail) {
                                                                    toast.error('Please enter a valid email.');
                                                                    return;
                                                                }

                                                                const extractedName = email.split('@')[0];
                                                                const newAgent = {
                                                                    email,
                                                                    name: extractedName,
                                                                };

                                                                draftCoAgents.push(newAgent);
                                                            }

                                                            // Only proceed after validation
                                                            setCoAgents(draftCoAgents);
                                                            setCoAgentEmail('');
                                                            setDraftCoAgents([]);
                                                            setOpenAddCoAgentDialog(false);
                                                        }}
                                                        className="bg-[#4290E9] text-white hover:bg-[#005fb8] w-full md:w-[176px] h-[44px] font-[400] text-[20px] rounded-md"
                                                    >
                                                        Add
                                                    </button>
                                                </AlertDialogFooter>
                                            </form>
                                        </div>

                                    </div>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                        <div className="border border-[#BBBBBB] mt-[12px] px-[6px] py-[8px] rounded-[6px] bg-[#EEEEEE] flex flex-wrap gap-[6px] min-h-[67px]">
                            {adminEmail && (
                                <div
                                    className="flex items-center bg-[#E4E4E4] px-[6px] h-[24px] py-1.5 rounded-[10px] shadow-sm max-w-full break-words cursor-pointer overflow-hidden"
                                >
                                    <span className="text-sm font-normal text-[#7D7D7D] break-words whitespace-pre-wrap overflow-hidden text-ellipsis">Admin: {adminEmail}</span>
                                    <button
                                        type="button"
                                        className="text-red-500 hover:text-red-700 ml-2 flex-shrink-0"
                                        onClick={() => removeAdmin()}
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                            {coAgents.map((coagent, index) => (
                                <div
                                    key={index}
                                    className="flex items-center bg-[#E4E4E4] px-[6px] h-[24px] py-1.5 rounded-[10px] shadow-sm max-w-full break-words cursor-pointer overflow-hidden"
                                    style={{ maxWidth: '100%' }}
                                >
                                    <span className="text-sm font-normal text-[#7D7D7D] break-words whitespace-pre-wrap overflow-hidden text-ellipsis" onClick={() => setOpenAddCoAgentDialog(true)}>
                                        {coagent.email || 'No Email Provided'} {coagent.percentage !== undefined && `(${coagent.percentage}%)`}
                                    </span>
                                    <button
                                        onClick={() => handleRemoveCoAgent(index)}
                                        className="text-red-500 hover:text-red-700 ml-2 flex-shrink-0"
                                    >
                                        <X size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                {showVendorModal && (
                    <div className="w-full mt-8">
                        <div className='flex items-center justify-between'>
                            <p className="text-[#424242] font-normal text-sm">CC</p>
                            <div className='flex items-center gap-x-[10px] cursor-pointer' onClick={handleOpenAddCoAgentDialog1}>
                                <p className='text-base font-semibold font-raleway text-[#6BAE41]'>Add</p>
                                <Plus className='w-[18px] h-[18px] bg-[#6BAE41] text-white rounded-sm ' />
                            </div>
                            <AlertDialog open={openAddCoAgentDialog} onOpenChange={setOpenAddCoAgentDialog}>
                                <AlertDialogContent className="w-[320px] md:w-[470px] h-[360px] rounded-[8px] p-4 md:p-6 gap-[10px] font-alexandria overflow-y-auto">
                                    <AlertDialogHeader>
                                        <AlertDialogTitle className="flex items-center uppercase justify-between text-[#4290E9] text-[18px] font-[600]">
                                            CC
                                            <AlertDialogCancel onClick={(e) => {
                                                e.stopPropagation();
                                                setOpenAddCoAgentDialog(false);
                                                setCoAgentEmailVendor("");
                                                setDraftCoAgentsVendor([]);
                                            }} className="border-none !shadow-none">
                                                <X className="!w-[20px] !h-[20px] cursor-pointer text-[#7D7D7D]" />
                                            </AlertDialogCancel>
                                        </AlertDialogTitle>
                                        <hr className="w-full h-[1px] text-[#BBBBBB]" />
                                    </AlertDialogHeader>

                                    <div className="flex flex-col " >
                                        <div onClick={(e) => e.stopPropagation()} className="flex flex-col gap-4">
                                            <form >
                                                <div className="flex flex-col gap-4">
                                                    {/* Admin Section */}
                                                    <div>
                                                        <div className="flex justify-between items-center mb-2">
                                                            <span className="text-base font-normal text-[#666666]">Admin</span>
                                                            <button
                                                                type='button'
                                                                className="flex items-center text-[#E06D5E] text-base font-semibold font-raleway"
                                                                onClick={removeAdmin1}
                                                            >
                                                                Remove <Minus className='w-[18px] h-[18px] bg-[#E06D5E] text-white rounded-sm ml-[10px]' />
                                                            </button>
                                                        </div>
                                                        {adminEmailVendor && (
                                                            <div
                                                                className="bg-[#E4E4E4] text-[#424242] w-fit flex items-center px-3 py-1 rounded-full text-sm"
                                                            >
                                                                {adminEmailVendor}
                                                                <button
                                                                    type="button"
                                                                    className="ml-2 text-red-500"
                                                                    onClick={() => removeAdmin1()}
                                                                >
                                                                    <X className="w-4 h-4" />
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* Co Agents Section */}
                                                    <div className="flex flex-col gap-2">
                                                        <div className="flex justify-between items-center">
                                                            <label className="text-base font-normal text-[#666666]">Co Agents</label>
                                                            <button
                                                                type="button"
                                                                className="flex items-center text-[#6BAE41] text-base font-semibold mt-1 font-raleway"
                                                                onClick={handleAdd1}
                                                            >
                                                                Add
                                                                <Plus className="w-[18px] h-[18px] bg-[#6BAE41] text-white rounded-sm ml-[10px]" />
                                                            </button>
                                                        </div>

                                                        {/* 👇 Render added co-agents above the form fields */}
                                                        {draftCoAgentsVendor.length > 0 && (
                                                            <div className="flex flex-wrap gap-2 py-3">
                                                                {draftCoAgentsVendor.map((agent, index) => (
                                                                    <div
                                                                        key={index}
                                                                        className="bg-[#E4E4E4] text-[#424242] flex items-center px-3 py-1 rounded-full text-sm"
                                                                    >
                                                                        {agent.email} {agent.percentage !== undefined && `(${agent.percentage}%)`}
                                                                        <button
                                                                            type="button"
                                                                            className="ml-2 text-red-500"
                                                                            onClick={() => handleRemove1(index)}
                                                                        >
                                                                            <X className="w-4 h-4" />
                                                                        </button>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}

                                                        <div className="grid grid-cols-2 w-full gap-x-2.5 text-[#666666]">
                                                            <div className="relative w-full col-span-2">
                                                                <label htmlFor="email" className="block text-sm font-normal">
                                                                    Email <span className="text-red-500">*</span>
                                                                </label>
                                                                <Input
                                                                    id="email"
                                                                    type="email"
                                                                    value={coAgentEmailVendor}
                                                                    onChange={(e) => {
                                                                        setCoAgentEmailVendor(e.target.value);
                                                                    }}
                                                                    className="h-[42px] w-full bg-[#EEEEEE] border text-[16px] border-[#BBBBBB] mt-[12px]"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>

                                                </div>
                                                <hr className="w-full h-[1px] text-[#BBBBBB] my-[16px]" />
                                                <AlertDialogFooter className="flex flex-col md:flex-row md:justify-center gap-[5px]  mt-2 font-alexandria">
                                                    <AlertDialogCancel onClick={(e) => {
                                                        e.stopPropagation();
                                                        setOpenAddCoAgentDialog(false);
                                                        setCoAgentEmailVendor("");
                                                        setDraftCoAgentsVendor([]);
                                                    }} className="bg-white w-full md:w-[176px] h-[44px] text-[20px] font-[400] border border-[#0078D4] text-[#0078D4] hover:bg-[#f1f8ff]">
                                                        Cancel
                                                    </AlertDialogCancel>
                                                    <button
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.stopPropagation();

                                                            const email = coAgentEmailVendor.trim();
                                                            const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
                                                            const needsToAdd = email !== '';

                                                            if (needsToAdd) {
                                                                if (!isValidEmail) {
                                                                    toast.error('Please enter a valid email.');
                                                                    return;
                                                                }

                                                                const extractedName = email.split('@')[0];
                                                                const newAgent = {
                                                                    email,
                                                                    name: extractedName,
                                                                };

                                                                draftCoAgentsVendor.push(newAgent);
                                                            }
                                                            setCoAgentsVendor(draftCoAgentsVendor);
                                                            setCoAgentEmailVendor('');
                                                            setDraftCoAgentsVendor([]);
                                                            setOpenAddCoAgentDialog(false);
                                                        }}
                                                        className="bg-[#4290E9] text-white hover:bg-[#005fb8] w-full md:w-[176px] h-[44px] font-[400] text-[20px] rounded-md"
                                                    >
                                                        Add
                                                    </button>
                                                </AlertDialogFooter>
                                            </form>
                                        </div>

                                    </div>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                        <div className="border border-[#BBBBBB] mt-[12px] px-[6px] py-[8px] rounded-[6px] bg-[#EEEEEE] flex flex-wrap gap-[6px] min-h-[67px]">
                            {adminEmailVendor && (
                                <div
                                    className="flex items-center bg-[#E4E4E4] px-[6px] h-[24px] py-1.5 rounded-[10px] shadow-sm max-w-full break-words cursor-pointer overflow-hidden"
                                >
                                    <span className="text-sm font-normal text-[#7D7D7D] break-words whitespace-pre-wrap overflow-hidden text-ellipsis">Admin: {adminEmail}</span>
                                    <button
                                        type="button"
                                        className="text-red-500 hover:text-red-700 ml-2 flex-shrink-0"
                                        onClick={() => removeAdmin1()}
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                            {coAgentsVendor.map((coagent, index) => (
                                <div
                                    key={index}
                                    className="flex items-center bg-[#E4E4E4] px-[6px] h-[24px] py-1.5 rounded-[10px] shadow-sm max-w-full break-words cursor-pointer overflow-hidden"
                                    style={{ maxWidth: '100%' }}
                                >
                                    <span className="text-sm font-normal text-[#7D7D7D] break-words whitespace-pre-wrap overflow-hidden text-ellipsis" onClick={() => setOpenAddCoAgentDialog(true)}>
                                        {coagent.email || 'No Email Provided'} {coagent.percentage !== undefined && `(${coagent.percentage}%)`}
                                    </span>
                                    <button
                                        onClick={() => handleRemoveCoAgent1(index)}
                                        className="text-red-500 hover:text-red-700 ml-2 flex-shrink-0"
                                    >
                                        <X size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                <div className="border-b-[1px] border-[#E4E4E4] pb-2">
                </div>
                <div className="flex justify-end gap-3">
                    {bothSelected && showAgentModal && (
                        // Step 1 of 2 (Agent only)
                        <div className="flex items-center gap-x-4 font-raleway">
                            <AlertDialogCancel onClick={handleClose} className="bg-white w-full md:w-[170px] h-[44px] text-[20px] font-[600] border border-[#0078D4] text-[#0078D4] hover:bg-[#f1f8ff]">
                                Cancel
                            </AlertDialogCancel>
                            <Button
                                onClick={handleNext}
                                className="bg-[#4290E9] text-white hover:bg-[#005fb8] w-full md:w-[170px] h-[44px] text-[20px] font-[600]"
                            >
                                Next
                            </Button>
                        </div>
                    )}

                    {bothSelected && showVendorModal && (
                        // Step 2 of 2 (Vendor only)
                        <div className="flex items-center gap-x-4 font-raleway">
                            <Button
                                onClick={handleBack}
                                className="bg-white w-full md:w-[170px] h-[44px] text-[20px] font-[600] border border-[#0078D4] text-[#0078D4] hover:bg-[#f1f8ff]"
                            >
                                Back
                            </Button>
                            <Button
                                onClick={handleSave}
                                className="bg-[#4290E9] w-full md:w-[170px] h-[44px] text-[20px] font-[600] text-white hover:bg-[#005fb8]"
                            >
                                Save And Exit
                            </Button>
                        </div>
                    )}

                    {!bothSelected && showAgentModal && (
                        <div className="flex items-center gap-x-4 font-raleway">
                            <AlertDialogCancel onClick={handleClose} className="bg-white w-full md:w-[170px] h-[44px] text-[20px] font-[600] border border-[#0078D4] text-[#0078D4] hover:bg-[#f1f8ff]">
                                Cancel
                            </AlertDialogCancel>
                            <Button
                                onClick={handleSave}
                                className="bg-[#4290E9] w-full md:w-[170px] h-[44px] text-[20px] font-[600] text-white hover:bg-[#005fb8]"
                            >
                                Save And Exit
                            </Button>
                        </div>
                    )}

                    {!bothSelected && showVendorModal && (
                        <div className="flex items-center gap-x-4 font-raleway">
                            <AlertDialogCancel onClick={handleClose} className="bg-white w-full md:w-[170px] h-[44px] text-[20px] font-[600] border border-[#0078D4] text-[#0078D4] hover:bg-[#f1f8ff]">
                                Cancel
                            </AlertDialogCancel>
                            <Button
                                onClick={handleSave}
                                className="bg-[#4290E9] w-full md:w-[170px] h-[44px] text-[20px] font-[600] text-white hover:bg-[#005fb8]"
                            >
                                Save And Exit
                            </Button>
                        </div>
                    )}
                </div>



            </AlertDialogContent>
            <AlertDialog open={showConfirmation} onOpenChange={setShowConfirmation}>
                <AlertDialogContent className="w-[320px] md:w-[565px] max-w-[565px] rounded-[8px] p-4 md:p-6 gap-[10px] font-alexandria">
                    <AlertDialogHeader className="mb-2">
                        <AlertDialogTitle className="flex items-center justify-between text-[#4290E9] text-[18px] font-[600] border-b-[1px] border-[#E4E4E4] pb-2">
                            SAVE AND EXIT
                            <AlertDialogCancel className="border-none !shadow-none">
                                <X className="!w-[20px] !h-[20px] cursor-pointer text-[#7D7D7D]" />
                            </AlertDialogCancel>
                        </AlertDialogTitle>
                    </AlertDialogHeader>

                    <div className="flex items-start gap-3">
                        <div className="w-fit">
                            <WarningIcon width={48} fill="#DC9600" />
                        </div>
                        <AlertDialogDescription className="text-[16px] font-[400] text-[#666666]">
                            Are you sure you want to save and exit? This cannot be undone.
                        </AlertDialogDescription>
                    </div>

                    <AlertDialogFooter className="flex flex-col md:flex-row md:justify-end gap-[5px]  mt-2 font-alexandria">
                        <AlertDialogCancel className="bg-white w-full md:w-[170px] h-[44px] text-[20px] font-[400] border border-[#0078D4] text-[#0078D4] hover:bg-[#f1f8ff]">
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            className="bg-[#4290E9] text-white hover:bg-[#005fb8] w-full  md:w-[170px] h-[44px] font-[400] text-[20px]"
                            onClick={handleOkClick}
                        >
                            OK
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
                <SaveModal
                    isOpen={openSave}
                    onClose={() => setOpenSave(false)}
                    // isLoading={true}
                    isSuccess={true}
                // backLink="/dashboard/agents"
                // title={'Agents'}
                />
            </AlertDialog>
        </AlertDialog>
    )
}

export default NotificationModal
