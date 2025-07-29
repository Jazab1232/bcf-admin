'use client';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Check } from 'lucide-react';
import React, { useRef, useState } from 'react'
import { Services } from '../../services/page';

function FileTab2({ currentService }: { currentService?: Services }) {
    const [files, setFiles] = useState<File[]>([]);
    const [mediaUploaded, setMediaUploaded] = useState<boolean>(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const handleFileInputClick = () => {
        fileInputRef.current?.click();
    };
    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newFiles = Array.from(e.target.files || []); setFiles(prev => {
            return [...prev, ...newFiles];
        });

    };
    console.log('currentService',currentService);
    

    return (
        <div className='font-alexandria w-full'>
            <div className='h-[66px] w-full bg-[#E4E4E4] flex justify-between items-center px-4 font-alexandria'>
                <div className='h-[66px] w-full bg-[#E4E4E4] flex justify-between items-center px-4 font-alexandria'>
                    <div>
                        <Button

                            onClick={handleFileInputClick}
                            className='bg-[#4290E9] h-[32px] w-[150px] flex justify-center items-center hover:bg-[#4999f5]'>Add File</Button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            multiple
                            hidden
                            accept="image/*"
                            onChange={handleFileSelect}
                        />
                    </div>
                    <div>
                        <p className='flex flex-col'><span className='text-[#4290E9] font-bold'>{currentService ? currentService.name:'3D Tour'} </span>
                            {/* <span className='text-[12px] text-[#7D7D7D]'>20 Photos</span> */}
                            </p>
                    </div>
                    <div>
                        <Button
                            onClick={() => setMediaUploaded(true)}
                            className={`${mediaUploaded ? "bg-[#6BAE41] hover:bg-[#7dc94f]" : 'bg-[#4290E9] hover:bg-[#4999f5]'}  h-[32px] w-[150px] flex justify-center items-center `}>{mediaUploaded ? <Check color="#fff" size={14} /> : 'Send for Approval'} </Button>
                    </div>
                </div>

            </div>
            <div className='flex flex-col items-center justify-center my-4'>
                <div className='w-[410px]'>
                    <Label className='text-[14px]  text-[#424242]'>3D Tour Link - Branded</Label>
                    <Input className='w-full h-[42px] text-[#666666]' />
                </div>
                <div className='w-[410px] mt-[10px]'>
                    <Label className='text-[14px] text-[#424242]'>3D Tour Link - Unbranded</Label>
                    <Input className='w-full h-[42px] text-[#666]' />
                </div>
            </div>

            <div className='w-full'>
                <Accordion type="single" defaultValue="Preview" className="w-full">
                    <AccordionItem value="Preview">
                        <AccordionTrigger className="px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] text-[#4290E9] text-[18px] font-[600] uppercase [&>svg]:text-[#4290E9]  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current">
                            Matterport Preview
                        </AccordionTrigger>
                        <AccordionContent>
                            <div className="w-full flex flex-col items-center gap-[20px] py-[30px]">
                                {files.map((file, idx) => (
                                    <div key={idx} className="w-[80%]">
                                        {/* eslint-disable @next/next/no-img-element */}
                                        <img
                                            src={URL.createObjectURL(file)}
                                            alt="preview"
                                            className="w-full h-auto object-contain"
                                        />
                                    </div>
                                ))}
                            </div>

                        </AccordionContent>
                    </AccordionItem>
                </Accordion>

            </div>
        </div>
    )
}

export default FileTab2