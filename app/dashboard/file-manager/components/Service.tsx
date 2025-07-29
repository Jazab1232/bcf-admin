import ConfirmationDialog from '@/components/ConfirmationDialog'
import { Button } from '@/components/ui/button'
import React, { useState } from 'react'
import HouseSheetModal from './HouseSheetModal';
import { Order } from '../../orders/page';
import Image from 'next/image';
import { AddImage, DownloadIcon } from '@/components/Icons';
import { Check } from 'lucide-react';
const squareFootageData = [
    { label: 'Total Square Footage', value: '2000 FT2' },
    { label: 'First Level', value: '2000 FT2' },
    { label: 'Second Level', value: '2000 FT2' },
    { label: 'Third Level Level', value: '2000 FT2' },
    { label: 'Garage', value: '2000 FT2' },
    { label: 'Mechanical', value: '2000 FT2' },
    { label: 'Storage', value: '2000 FT2' },
    { label: 'Yard', value: '2000 FT2' },
];
type Props = {
    orderData: Order | null;
};
const Service: React.FC<Props> = ({ orderData }) => {
    const [mediaUploaded, setMediaUploaded] = useState<boolean>(false);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [brandedFile, setBrandedFile] = useState<File | null>(null);
    const [dimensionFile, setDimensionFile] = useState<File | null>(null);
    const [unBrandedFile, setUnBrandedFile] = useState<File | null>(null);
    const [brandImageFile, setBrandImageFile] = useState<File | null>(null);
    const [unBrandedImageFile, setUnBrandedImageFile] = useState<File | null>(null);
    const [dimensionFile1, setDimensionFile1] = useState<File | null>(null);
    const [additionalFile1, setAdditionalFile1] = useState<File | null>(null);
    const [additionalFile2, setAdditionalFile2] = useState<File | null>(null);
    const [additionalFile3, setAdditionalFile3] = useState<File | null>(null);
    const [additionalFile4, setAdditionalFile4] = useState<File | null>(null);
    const [additionalFile5, setAdditionalFile5] = useState<File | null>(null);
    const [additionalFile6, setAdditionalFile6] = useState<File | null>(null);
    const [additionalUrl1, setAdditionalUrl1] = useState<string | null>(null);
    const [additionalUrl2, setAdditionalUrl2] = useState<string | null>(null);
    const [additionalUrl3, setAdditionalUrl3] = useState<string | null>(null);
    const [additionalUrl4, setAdditionalUrl4] = useState<string | null>(null);
    const [additionalUrl5, setAdditionalUrl5] = useState<string | null>(null);
    const [additionalUrl6, setAdditionalUrl6] = useState<string | null>(null);
    const [brandedUrl, setBrandedUrl] = useState<string | null>(null);
    const [dimensionUrl, setDimensionUrl] = useState<string | null>(null);
    const [unBrandedUrl, setUnBrandedUrl] = useState<string | null>(null);
    const [brandImageUrl, setBrandImageUrl] = useState<string | null>(null);
    const [unBrandedImageUrl, setUnBrandedImageUrl] = useState<string | null>(null);
    const [dimensionUrl1, setDimensionUrl1] = useState<string | null>(null);
    const [showAgain, setShowAgain] = useState(true);
    const [open, setOpen] = useState(false);
    const [pendingAction, setPendingAction] = useState<(() => void) | null>(
        null
    );
    const confirmAndExecute = () => {
        pendingAction?.();
        setPendingAction(null);
    };
    console.log(dimensionFile);
    console.log(dimensionFile1);
    console.log(brandImageFile);
    console.log(unBrandedFile);
    console.log(brandedFile);
    console.log(unBrandedImageFile)
    console.log(brandImageFile);
    console.log(additionalFile1);
    console.log(additionalFile2);
    console.log(additionalFile3);
    console.log(additionalFile4);
    console.log(additionalFile5);
    console.log(additionalFile6);
    return (
        <div>
            <div className='w-full justify-between h-[65px] bg-[#E4E4E4] font-alexandria pr-5 z-10 flex items-center border-b border-[#BBBBBB] px-6' >
                <Button onClick={() => setShowConfirmation(true)} className='w-[150px] md:w-[143px] h-[32px] md:h-[32px]  justify-center rounded-[6px] font-raleway border-[1px] border-[#4290E9] bg-[#4290E9] text-[14px] md:text-[16px] font-[600] text-[#EEEEEE] flex gap-[5px] items-center hover:text-[#fff] hover:bg-[#4290E9]'>Add File</Button>
                <p className='text-[16px] font-bold text-[#4290E9]'>2D Floor Plans</p>
                <div className='flex items-center gap-x-[14px]'>
                    {/* <Button className='w-[150px] md:w-[143px] h-[32px] md:h-[32px]  justify-center rounded-[6px] font-raleway border-[1px] border-[#4290E9] bg-[#4290E9] text-[14px] md:text-[16px] font-[600] text-[#EEEEEE] flex gap-[5px] items-center hover:text-[#fff] hover:bg-[#4290E9]'>Download All File</Button> */}
                    <div>
                        <Button
                            onClick={() => {
                                setMediaUploaded(true);
                                // setSelectedFiles(prev =>
                                //  prev.map(file => ({ ...file, upload: true }))
                                // );
                            }}
                            className={`${mediaUploaded ? "bg-[#6BAE41] hover:bg-[#7dc94f]" : 'bg-[#4290E9] hover:bg-[#4999f5]'} h-[32px] w-[150px] flex justify-center items-center `}>{mediaUploaded ? <Check color="#fff" size={14} /> : 'Submit to Client'} </Button>
                    </div>
                </div>
            </div>
            <div className='px-[200px] pt-[54px]'>
                <div className='px-[80px] pb-[60px] gap-y-6'>
                    <p className='font-semibold text-lg text-[#4290E9] uppercase'>Square Footage</p>
                    <div className="flex justify-center">
                        <div className="grid grid-cols-2 w-[700px] gap-y-4 text-[15px] font-normal text-[#666666] px-[66px] pt-6">
                            {squareFootageData.map((item, index) => (
                                <div key={index} className="flex justify-between pr-10">
                                    <span>{item.label}</span>
                                    <span>{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='flex items-center justify-end pt-6'>
                        <Button onClick={() => setOpen(true)} className='w-[150px] md:w-[143px] h-[32px] md:h-[32px]  justify-center rounded-[6px] font-raleway border-[1px] border-[#4290E9] bg-[#4290E9] text-[14px] md:text-[16px] font-[600] text-[#EEEEEE] flex gap-[5px] items-center hover:text-[#fff] hover:bg-[#4290E9]'>Edit</Button>
                    </div>
                </div>
            </div>
            <div className='px-[230px] py-[54px]'>
                <div className="grid grid-cols-3 gap-[80px]">
                    <div>
                        <p className='uppercase text-lg font-semibold text-[#4290E9] pl-3 pb-2'>Dimensions PDF</p>
                        <div className="flex items-center justify-center w-full">
                            <label
                                htmlFor="dimension"
                                className="relative flex flex-col items-center justify-center w-[280px] h-[175px] border border-[#A8A8A8] rounded-[6px] cursor-pointer bg-[#EEEEEE] overflow-hidden"
                            >
                                {dimensionUrl ? (
                                    <Image
                                        src={dimensionUrl}
                                        alt="Preview"
                                        fill
                                        className="object-contain"
                                        unoptimized
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center px-4 py-[50px]">
                                        <AddImage />
                                        <p className="text-[16px] text-[#8E8E8E] font-normal">Drag Drop Files</p>
                                        <p className="text-[14px] text-[#8E8E8E] font-normal">RAW, JPG, PNG, PDF, MP4</p>
                                    </div>
                                )}
                            </label>

                            <input
                                id="dimension"
                                type="file"
                                className="hidden"
                                accept=".raw,.jpg,.jpeg,.png,.pdf,.mp4"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setDimensionFile(file);
                                        setDimensionUrl(URL.createObjectURL(file));
                                    }
                                }}
                            />
                        </div>
                        <div className="w-full min-h-[30px] px-3 py-3">
                            {dimensionFile && (
                                <div className="w-[280px] flex items-center justify-between">
                                    <p className='text-[9px] font-normal text-[#666666]'>Uploaded by: Taylor Tayburn</p>
                                    <p className='text-[9px] font-normal text-[#666666]'>05/15/2025</p>
                                    <div className='cursor-pointer'>
                                        <DownloadIcon width='24px' height='24px' fill='#6BAE41' />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div>
                        <p className='uppercase text-lg font-semibold text-[#4290E9] pl-3  pb-2'>Branded Floor Plan </p>
                        <div className="flex items-center justify-center w-full">
                            <label htmlFor="branded" className="relative flex flex-col items-center justify-center w-[280px] h-[175px] border border-[#A8A8A8] rounded-[6px] cursor-pointer bg-[#EEEEEE] overflow-hidden">
                                {brandedUrl ? (
                                    <Image
                                        src={brandedUrl}
                                        alt="Preview"
                                        fill
                                        className="object-contain"
                                        unoptimized
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center px-4 py-[50px]">
                                        <AddImage />
                                        <p className="text-[16px] text-[#8E8E8E] font-normal">Drag Drop Files
                                        </p>
                                        <p className="text-[14px] text-[#8E8E8E] font-normal">RAW, JPG, PNG, PDF, MP4</p>
                                    </div>
                                )}
                            </label>

                            <input
                                id="branded"
                                type="file"
                                className="hidden"
                                accept=".raw,.jpg,.jpeg,.png,.pdf,.mp4"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setBrandedFile(file);
                                        setBrandedUrl(URL.createObjectURL(file));
                                    }
                                }}
                            />
                        </div>
                        <div className="min-h-[24px]">
                            <div className="w-full min-h-[30px] px-3 py-3">
                                {brandedFile && (
                                    <div className="w-[280px] flex items-center justify-between">
                                        <p className='text-[9px] font-normal text-[#666666]'>Uploaded by: Taylor Tayburn</p>
                                        <p className='text-[9px] font-normal text-[#666666]'>05/15/2025</p>
                                        <div className='cursor-pointer'>
                                            <DownloadIcon width='24px' height='24px' fill='#6BAE41' />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>
                    <div>
                        <p className='uppercase text-lg font-semibold text-[#4290E9] pl-3 whitespace-nowrap  pb-2'>UnBranded Floor Plan</p>
                        <div className="flex items-center justify-center w-full">
                            <label htmlFor="unbranded" className="relative flex flex-col items-center justify-center w-[280px] h-[175px] border border-[#A8A8A8] rounded-[6px] cursor-pointer bg-[#EEEEEE] overflow-hidden">
                                {unBrandedUrl ? (
                                    <Image
                                        src={unBrandedUrl}
                                        alt="Preview"
                                        fill
                                        className="object-contain"
                                        unoptimized
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center px-4 py-[50px]">
                                        <AddImage />
                                        <p className="text-[16px] text-[#8E8E8E] font-normal">Drag Drop Files
                                        </p>
                                        <p className="text-[14px] text-[#8E8E8E] font-normal">RAW, JPG, PNG, PDF, MP4</p>
                                    </div>
                                )}
                            </label>

                            <input
                                id="unbranded"
                                type="file"
                                className="hidden"
                                accept=".raw,.jpg,.jpeg,.png,.pdf,.mp4"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setUnBrandedFile(file);
                                        setUnBrandedUrl(URL.createObjectURL(file));
                                    }
                                }}
                            />
                        </div>
                        <div className="w-full min-h-[30px] px-3 py-3">
                            {unBrandedFile && (
                                <div className="w-[280px] flex items-center justify-between">
                                    <p className='text-[9px] font-normal text-[#666666]'>Uploaded by: Taylor Tayburn</p>
                                    <p className='text-[9px] font-normal text-[#666666]'>05/15/2025</p>
                                    <div className='cursor-pointer'>
                                        <DownloadIcon width='24px' height='24px' fill='#6BAE41' />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div>
                        <p className='uppercase text-lg font-semibold text-[#4290E9] pl-3  pb-2'>Branded Image</p>
                        <div className="flex items-center justify-center w-full">
                            <label htmlFor="brandedimage" className="relative flex flex-col items-center justify-center w-[280px] h-[175px] border border-[#A8A8A8] rounded-[6px] cursor-pointer bg-[#EEEEEE] overflow-hidden">
                                {brandImageUrl ? (
                                    <Image
                                        src={brandImageUrl}
                                        alt="Preview"
                                        fill
                                        className="object-contain"
                                        unoptimized
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center px-4 py-[50px]">
                                        <AddImage />
                                        <p className="text-[16px] text-[#8E8E8E] font-normal">Drag Drop Files
                                        </p>
                                        <p className="text-[14px] text-[#8E8E8E] font-normal">RAW, JPG, PNG, PDF, MP4</p>
                                    </div>
                                )}
                            </label>

                            <input
                                id="brandedimage"
                                type="file"
                                className="hidden"
                                accept=".raw,.jpg,.jpeg,.png,.pdf,.mp4"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setBrandImageFile(file);
                                        setBrandImageUrl(URL.createObjectURL(file));
                                    }
                                }}
                            />
                        </div>
                        <div className="w-full min-h-[30px] px-3 py-3">
                            {brandImageFile && (
                                <div className="w-[280px] flex items-center justify-between">
                                    <p className='text-[9px] font-normal text-[#666666]'>Uploaded by: Taylor Tayburn</p>
                                    <p className='text-[9px] font-normal text-[#666666]'>05/15/2025</p>
                                    <div className='cursor-pointer'>
                                        <DownloadIcon width='24px' height='24px' fill='#6BAE41' />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div>
                        <p className='uppercase text-lg font-semibold text-[#4290E9] pl-3  pb-2'>Unbranded Image</p>
                        <div className="flex items-center justify-center w-full">
                            <label htmlFor="unbrandedimage" className="relative flex flex-col items-center justify-center w-[280px] h-[175px] border border-[#A8A8A8] rounded-[6px] cursor-pointer bg-[#EEEEEE] overflow-hidden">
                                {unBrandedImageUrl ? (
                                    <Image
                                        src={unBrandedImageUrl}
                                        alt="Preview"
                                        fill
                                        className="object-contain"
                                        unoptimized
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center px-4 py-[50px]">
                                        <AddImage />
                                        <p className="text-[16px] text-[#8E8E8E] font-normal">Drag Drop Files
                                        </p>
                                        <p className="text-[14px] text-[#8E8E8E] font-normal">RAW, JPG, PNG, PDF, MP4</p>
                                    </div>
                                )}
                            </label>

                            <input
                                id="unbrandedimage"
                                type="file"
                                className="hidden"
                                accept=".raw,.jpg,.jpeg,.png,.pdf,.mp4"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setUnBrandedImageFile(file);
                                        setUnBrandedImageUrl(URL.createObjectURL(file));
                                    }
                                }}
                            />
                        </div>
                        <div className="w-full min-h-[30px] px-3 py-3">
                            {unBrandedImageFile && (
                                <div className="w-[280px] flex items-center justify-between">
                                    <p className='text-[9px] font-normal text-[#666666]'>Uploaded by: Taylor Tayburn</p>
                                    <p className='text-[9px] font-normal text-[#666666]'>05/15/2025</p>
                                    <div className='cursor-pointer'>
                                        <DownloadIcon width='24px' height='24px' fill='#6BAE41' />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div>
                        <p className='uppercase text-lg font-semibold text-[#4290E9] pl-3  pb-2'>Dimensions PDF</p>
                        <div className="flex items-center justify-center w-full">
                            <label htmlFor="dimension1" className="relative flex flex-col items-center justify-center w-[280px] h-[175px] border border-[#A8A8A8] rounded-[6px] cursor-pointer bg-[#EEEEEE] overflow-hidden">
                                {dimensionUrl1 ? (
                                    <Image
                                        src={dimensionUrl1}
                                        alt="Preview"
                                        fill
                                        className="object-contain"
                                        unoptimized
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center px-4 py-[50px]">
                                        <AddImage />
                                        <p className="text-[16px] text-[#8E8E8E] font-normal">Drag Drop Files
                                        </p>
                                        <p className="text-[14px] text-[#8E8E8E] font-normal">RAW, JPG, PNG, PDF, MP4</p>
                                    </div>
                                )}
                            </label>

                            <input
                                id="dimension1"
                                type="file"
                                className="hidden"
                                accept=".raw,.jpg,.jpeg,.png,.pdf,.mp4"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setDimensionFile1(file);
                                        setDimensionUrl1(URL.createObjectURL(file));
                                    }
                                }}
                            />
                        </div>
                        <div className="w-full min-h-[30px] px-3 py-3">
                            {dimensionFile1 && (
                                <div className="w-[280px] flex items-center justify-between">
                                    <p className='text-[9px] font-normal text-[#666666]'>Uploaded by: Taylor Tayburn</p>
                                    <p className='text-[9px] font-normal text-[#666666]'>05/15/2025</p>
                                    <div className='cursor-pointer'>
                                        <DownloadIcon width='24px' height='24px' fill='#6BAE41' />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div>
                        <p className='uppercase text-lg font-semibold text-[#4290E9] pl-3  pb-2'>Additional Files</p>
                        <div className="flex items-center justify-center w-full">
                            <label htmlFor="additional1" className="relative flex flex-col items-center justify-center w-[280px] h-[175px] border border-[#A8A8A8] rounded-[6px] cursor-pointer bg-[#EEEEEE] overflow-hidden">
                                {additionalUrl1 ? (
                                    <Image
                                        src={additionalUrl1}
                                        alt="Preview"
                                        fill
                                        className="object-contain"
                                        unoptimized
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center px-4 py-[50px]">
                                        <AddImage />
                                        <p className="text-[16px] text-[#8E8E8E] font-normal">Drag Drop Files
                                        </p>
                                        <p className="text-[14px] text-[#8E8E8E] font-normal">RAW, JPG, PNG, PDF, MP4</p>
                                    </div>
                                )}
                            </label>

                            <input
                                id="additional1"
                                type="file"
                                className="hidden"
                                accept=".raw,.jpg,.jpeg,.png,.pdf,.mp4"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setAdditionalFile1(file);
                                        setAdditionalUrl1(URL.createObjectURL(file));
                                    }
                                }}
                            />
                        </div>
                        <div className="w-full min-h-[30px] px-3 py-3">
                            {additionalFile1 && (
                                <div className="w-[280px] flex items-center justify-between">
                                    <p className='text-[9px] font-normal text-[#666666]'>Uploaded by: Taylor Tayburn</p>
                                    <p className='text-[9px] font-normal text-[#666666]'>05/15/2025</p>
                                    <div className='cursor-pointer'>
                                        <DownloadIcon width='24px' height='24px' fill='#6BAE41' />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-center w-full  mt-9">
                            <label htmlFor="additional2" className="relative flex flex-col items-center justify-center w-[280px] h-[175px] border border-[#A8A8A8] rounded-[6px] cursor-pointer bg-[#EEEEEE] overflow-hidden">
                                {additionalUrl2 ? (
                                    <Image
                                        src={additionalUrl2}
                                        alt="Preview"
                                        fill
                                        className="object-contain"
                                        unoptimized
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center px-4 py-[50px]">
                                        <AddImage />
                                        <p className="text-[16px] text-[#8E8E8E] font-normal">Drag Drop Files
                                        </p>
                                        <p className="text-[14px] text-[#8E8E8E] font-normal">RAW, JPG, PNG, PDF, MP4</p>
                                    </div>
                                )}
                            </label>

                            <input
                                id="additional2"
                                type="file"
                                className="hidden"
                                accept=".raw,.jpg,.jpeg,.png,.pdf,.mp4"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setAdditionalFile2(file);
                                        setAdditionalUrl2(URL.createObjectURL(file));
                                    }
                                }}
                            />
                        </div>
                        <div className="w-full min-h-[30px] px-3 py-3">
                            {additionalFile2 && (
                                <div className="w-[280px] flex items-center justify-between">
                                    <p className='text-[9px] font-normal text-[#666666]'>Uploaded by: Taylor Tayburn</p>
                                    <p className='text-[9px] font-normal text-[#666666]'>05/15/2025</p>
                                    <div className='cursor-pointer'>
                                        <DownloadIcon width='24px' height='24px' fill='#6BAE41' />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-center w-full mt-9">
                            <label htmlFor="additional3" className="relative flex flex-col items-center justify-center w-[280px] h-[175px] border border-[#A8A8A8] rounded-[6px] cursor-pointer bg-[#EEEEEE] overflow-hidden">
                                {additionalUrl3 ? (
                                    <Image
                                        src={additionalUrl3}
                                        alt="Preview"
                                        fill
                                        className="object-contain"
                                        unoptimized
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center px-4 py-[50px]">
                                        <AddImage />
                                        <p className="text-[16px] text-[#8E8E8E] font-normal">Drag Drop Files
                                        </p>
                                        <p className="text-[14px] text-[#8E8E8E] font-normal">RAW, JPG, PNG, PDF, MP4</p>
                                    </div>
                                )}
                            </label>

                            <input
                                id="additional3"
                                type="file"
                                className="hidden"
                                accept=".raw,.jpg,.jpeg,.png,.pdf,.mp4"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setAdditionalFile3(file);
                                        setAdditionalUrl3(URL.createObjectURL(file));
                                    }
                                }}
                            />
                        </div>
                        <div className="w-full min-h-[30px] px-3 py-3">
                            {additionalFile3 && (
                                <div className="w-[280px] flex items-center justify-between">
                                    <p className='text-[9px] font-normal text-[#666666]'>Uploaded by: Taylor Tayburn</p>
                                    <p className='text-[9px] font-normal text-[#666666]'>05/15/2025</p>
                                    <div className='cursor-pointer'>
                                        <DownloadIcon width='24px' height='24px' fill='#6BAE41' />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-center w-full">
                            <label htmlFor="additional4" className="relative flex flex-col items-center justify-center w-[280px] h-[175px] border border-[#A8A8A8] rounded-[6px] cursor-pointer bg-[#EEEEEE] overflow-hidden">
                                {additionalUrl4 ? (
                                    <Image
                                        src={additionalUrl4}
                                        alt="Preview"
                                        fill
                                        className="object-contain"
                                        unoptimized
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center px-4 py-[50px]">
                                        <AddImage />
                                        <p className="text-[16px] text-[#8E8E8E] font-normal">Drag Drop Files
                                        </p>
                                        <p className="text-[14px] text-[#8E8E8E] font-normal">RAW, JPG, PNG, PDF, MP4</p>
                                    </div>
                                )}
                            </label>

                            <input
                                id="additional4"
                                type="file"
                                className="hidden"
                                accept=".raw,.jpg,.jpeg,.png,.pdf,.mp4"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setAdditionalFile4(file);
                                        setAdditionalUrl4(URL.createObjectURL(file));
                                    }
                                }}
                            />
                        </div>
                        <div className="w-full min-h-[30px] px-3 py-3">
                            {additionalFile4 && (
                                <div className="w-[280px] flex items-center justify-between">
                                    <p className='text-[9px] font-normal text-[#666666]'>Uploaded by: Taylor Tayburn</p>
                                    <p className='text-[9px] font-normal text-[#666666]'>05/15/2025</p>
                                    <div className='cursor-pointer'>
                                        <DownloadIcon width='24px' height='24px' fill='#6BAE41' />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-center w-full">
                            <label htmlFor="additional5" className="relative flex flex-col items-center justify-center w-[280px] h-[175px] border border-[#A8A8A8] rounded-[6px] cursor-pointer bg-[#EEEEEE] overflow-hidden">
                                {additionalUrl5 ? (
                                    <Image
                                        src={additionalUrl5}
                                        alt="Preview"
                                        fill
                                        className="object-contain"
                                        unoptimized
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center px-4 py-[50px]">
                                        <AddImage />
                                        <p className="text-[16px] text-[#8E8E8E] font-normal">Drag Drop Files
                                        </p>
                                        <p className="text-[14px] text-[#8E8E8E] font-normal">RAW, JPG, PNG, PDF, MP4</p>
                                    </div>
                                )}
                            </label>

                            <input
                                id="additional5"
                                type="file"
                                className="hidden"
                                accept=".raw,.jpg,.jpeg,.png,.pdf,.mp4"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setAdditionalFile5(file);
                                        setAdditionalUrl5(URL.createObjectURL(file));
                                    }
                                }}
                            />
                        </div>
                        <div className="w-full min-h-[30px] px-3 py-3">
                            {additionalFile5 && (
                                <div className="w-[280px] flex items-center justify-between">
                                    <p className='text-[9px] font-normal text-[#666666]'>Uploaded by: Taylor Tayburn</p>
                                    <p className='text-[9px] font-normal text-[#666666]'>05/15/2025</p>
                                    <div className='cursor-pointer'>
                                        <DownloadIcon width='24px' height='24px' fill='#6BAE41' />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-center w-full">
                            <label htmlFor="additional6" className="relative flex flex-col items-center justify-center w-[280px] h-[175px] border border-[#A8A8A8] rounded-[6px] cursor-pointer bg-[#EEEEEE] overflow-hidden">
                                {additionalUrl6 ? (
                                    <Image
                                        src={additionalUrl6}
                                        alt="Preview"
                                        fill
                                        className="object-contain"
                                        unoptimized
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center px-4 py-[50px]">
                                        <AddImage />
                                        <p className="text-[16px] text-[#8E8E8E] font-normal">Drag Drop Files
                                        </p>
                                        <p className="text-[14px] text-[#8E8E8E] font-normal">RAW, JPG, PNG, PDF, MP4</p>
                                    </div>
                                )}
                            </label>

                            <input
                                id="additional6"
                                type="file"
                                className="hidden"
                                accept=".raw,.jpg,.jpeg,.png,.pdf,.mp4"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setAdditionalFile6(file);
                                        setAdditionalUrl6(URL.createObjectURL(file));
                                    }
                                }}
                            />
                        </div>
                        <div className="w-full min-h-[30px] px-3 py-3">
                            {additionalFile6 && (
                                <div className="w-[280px] flex items-center justify-between">
                                    <p className='text-[9px] font-normal text-[#666666]'>Uploaded by: Taylor Tayburn</p>
                                    <p className='text-[9px] font-normal text-[#666666]'>05/15/2025</p>
                                    <div className='cursor-pointer'>
                                        <DownloadIcon width='24px' height='24px' fill='#6BAE41' />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
            <ConfirmationDialog
                open={showConfirmation}
                setOpen={setShowConfirmation}
                onConfirm={confirmAndExecute}
                showAgain={showAgain}
                toggleShowAgain={() => setShowAgain(!showAgain)}
            />
            <HouseSheetModal
                orderData={orderData}
                open={open}
                setOpen={setOpen}
            />
        </div>
    )
}

export default Service