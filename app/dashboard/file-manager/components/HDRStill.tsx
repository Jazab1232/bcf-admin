'use client';
import React, { useEffect, useRef, useState } from 'react';
import FilePreviewModal from './FilePreviewModal';
import { Check, X } from 'lucide-react';
import { DownloadIcon } from '@/components/Icons';
import { Button } from '@/components/ui/button';
import FileUploader from './FileUploader';
import { Services } from '../../services/page';
import { useFileManagerContext } from '../FileManagerContext ';

export interface SelectedFiles {
    file: File;
    type: string;
    group?: string;
    upload?: boolean;
    service_id?: string

}

function FileTab1({ currentService }: { currentService?: Services }) {
    const [files, setFiles] = useState<File[]>([]);
    // const [selectedFiles, setSelectedFiles] = useState<SelectedFiles[]>([]);
    const [mediaUploaded, setMediaUploaded] = useState<boolean>(false);
    const [open, setOpen] = useState(false);
    const { selectedFiles, setSelectedFiles } = useFileManagerContext();
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleFileInputClick = () => {
        setFiles([])
        fileInputRef.current?.click();
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newFiles = Array.from(e.target.files || []);
        setFiles(newFiles);
    };

    const handleFilesChange = (selectedFiles: File[]) => {
        setFiles(selectedFiles);
    };
    console.log('Selected Files:', selectedFiles);

    useEffect(() => {
        if (files.length > 0) {
            setOpen(true);
        }

    }, [files])

    useEffect(() => {
        // const isNewfile = selectedFiles?.some(file => !file.upload);
        // if (isNewfile) {
        //     setMediaUploaded(false)
        // }
    }, [selectedFiles])
    // const filesToMap = selectedFiles[currentService?.uuid ?? ""] ?? [];
    const filesForService = selectedFiles.filter(f => f.service_id === currentService?.uuid);

    // const removeSelectedFile = (fileToRemove: File) => {
    //     setSelectedFiles(prev =>
    //         prev.filter(item => item.file !== fileToRemove)
    //     );
    // };

    return (
        <div>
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
                    <p className='flex flex-col'><span className='text-[#4290E9] font-bold'>{currentService ? currentService.name : ''}</span>
                        {/* <span className='text-[12px] text-[#7D7D7D]'>20 Photos</span> */}
                    </p>
                </div>
                <div>
                    <Button
                        onClick={() => {
                            setMediaUploaded(true);
                            // setSelectedFiles(prev =>
                            //     prev.map(file => ({ ...file, upload: true }))
                            // );
                        }}
                        className={`${mediaUploaded ? "bg-[#6BAE41] hover:bg-[#7dc94f]" : 'bg-[#4290E9] hover:bg-[#4999f5]'}  h-[32px] w-[150px] flex justify-center items-center `}>{mediaUploaded ? <Check color="#fff" size={14} /> : 'Submit to Client'} </Button>
                </div>
            </div>
            <div className="p-4">
                {filesForService.length === 0 && (
                    <div className='w-full flex justify-center items-center mt-20'>
                        <FileUploader onFilesChange={handleFilesChange} />
                    </div>)}
                <FilePreviewModal type='HDR_photos' open={open} onOpenChange={() => { setOpen(false) }} files={files} setSelectedFiles={setSelectedFiles} serviceUuid={currentService?.uuid ?? ''} />
                {filesForService.length > 0 && (
                    <div className="mt-4 w-full grid grid-cols-4 gap-2 bg-[#BBBBBB] p-3">
                        {filesForService.map((file, idx) => (
                            <div key={idx} className="bg-[#BBBBBB] h-auto relative">
                                <div className="relative w-full h-[240px]">
                                    {/* eslint-disable @next/next/no-img-element */}
                                    <img
                                        src={URL.createObjectURL(file.file)}
                                        alt="preview"
                                        className="w-full h-full object-cover"
                                    />
                                    <span
                                        className={`cursor-pointer absolute top-0 right-0 w-[60px] h-[60px] flex justify-end items-start p-[10px]`}
                                        style={{
                                            clipPath: 'polygon(100% 0, 0 0, 100% 100%)',
                                            backgroundColor: `${file.upload ? "#6BAE41" : "#E06D5E"}`,
                                        }}
                                        onClick={() => {
                                            setSelectedFiles(prev =>
                                                prev.flatMap(f => {
                                                    if (f.file === file.file && f.service_id === file.service_id) {
                                                        return f.upload ? [{ ...f, upload: false }] : [];
                                                    }
                                                    return [f];
                                                })
                                            );
                                        }}


                                    >
                                        {file.upload ? <Check color="#fff" size={14} /> : <X color="#fff" size={14} />}
                                    </span>
                                </div>
                                <div className='grid grid-cols-4 gap-2 justify-between items-center px-2 py-1 bg-[#BBBBBB] text-[9px]'>
                                    <p className="col-span-2 text-[#8E8E8E] mt-1 truncate">{file.file.name}</p>
                                    <div className='col-span-2 flex items-center justify-between'>
                                        <p className='text-[#8E8E8E] mt-1'>Exterior ({idx + 1} of {filesForService.length})</p>
                                        <span className='flex w-[24px] h-[24px] cursor-pointer'>
                                            <DownloadIcon width='24px' height='24px' fill='#6BAE41' />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                )}
            </div>
        </div>
    );
}

export default FileTab1;
