// components/GlobalTourSetting.tsx
import React, { useState, useEffect } from "react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "./ui/accordion";
import { Plus } from "lucide-react";
import { useAppContext } from "@/app/context/AppContext";
import TourSettingTable from "./TourSettingTable";
import AddAreaPopup, { AreaData } from "./AddAreaPopup";
import { Input } from "./ui/input";
import { CreateMediaSettings, SaveTourSettings, GetMediaSettings, GetTourSettings } from "@/app/dashboard/global-settings/global-settings";
import { toast } from "sonner";

type SizeType = {
    width: number;
    height: number;
};

type VideoSizesType = {
    original: SizeType;
    small: SizeType;
    large: SizeType;
    mls: SizeType;
};

type PhotoSizesType = {
    original: SizeType;
    small: SizeType;
    large: SizeType;
    mls: SizeType;
};

export default function GlobalTourSetting() {
    const { userType } = useAppContext();
    const [areas, setAreas] = useState<AreaData[]>([]);
    const [popupOpen, setPopupOpen] = useState(false);
    const [editingArea, setEditingArea] = useState<null | AreaData>(null);
    const [videoSizes, setVideoSizes] = useState<VideoSizesType>({
        original: { width: 0, height: 0 },
        small: { width: 0, height: 0 },
        large: { width: 0, height: 0 },
        mls: { width: 0, height: 0 }
    });
    const [photoSizes, setPhotoSizes] = useState<PhotoSizesType>({
        original: { width: 0, height: 0 },
        small: { width: 0, height: 0 },
        large: { width: 0, height: 0 },
        mls: { width: 0, height: 0 }
    });

    const [loading, setLoading] = useState(true);

    const fetchAreas = async () => {
        const token = localStorage.getItem('token');
        if (!token) return;

        setLoading(true);
        try {
            const mediaData = await GetMediaSettings(token);
            if (mediaData && mediaData.value) {
                const mediaSettings = mediaData.value
                if (mediaSettings.photos) setPhotoSizes(mediaSettings.photos);
                if (mediaSettings.videos) setVideoSizes(mediaSettings.videos);
            }

            const tourData = await GetTourSettings(token);
            if (tourData && tourData.value) {
                const mappedAreas = tourData.value.map((item: AreaData, index: number) => ({
                    ...item,
                    uuid: item.uuid || `temp-${index}-${Date.now()}`
                }));
                setAreas(mappedAreas);
            }

        } catch (error) {
            console.error('Failed to fetch settings:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAreas();
    }, []);

    const saveAllAreas = async (newAreas: AreaData[]) => {
        const token = localStorage.getItem('token');
        if (!token) {
            toast.error('Please login to save changes');
            return;
        }

        try {
            const payload = {
                value: newAreas.map(({ area, type, charge, discount, status, is_percentage }) => ({
                    area,
                    type,
                    charge,
                    discount,
                    status,
                    is_percentage
                }))
            };

            const response = await SaveTourSettings(payload, token);
            await fetchAreas();

            return response;
        } catch (error) {
            console.error('Failed to save areas:', error);
            toast.error('Failed to save changes. Please try again.');
            throw error;
        }
    };

    const handleAddArea = async (newArea: Omit<AreaData, 'id' | 'uuid'>) => {
        const tempArea = { ...newArea, uuid: `temp-${Date.now()}` };
        const updatedAreas = [...areas, tempArea];
        await saveAllAreas(updatedAreas);
        toast.success('Area added successfully');
    };

    const handleEditArea = async (updatedArea: AreaData) => {
        const updatedAreas = areas.map(area =>
            area.uuid === updatedArea.uuid ? updatedArea : area
        );
        await saveAllAreas(updatedAreas);
        toast.success('Area updated successfully');
    };

    const handleDeleteArea = async (uuid: string) => {
        const updatedAreas = areas.filter(area => area.uuid !== uuid);
        await saveAllAreas(updatedAreas);
    };

    const handleVideoSizeChange = (type: keyof VideoSizesType, dimension: keyof SizeType, value: number) => {
        setVideoSizes(prev => ({
            ...prev,
            [type]: {
                ...prev[type],
                [dimension]: value
            }
        }));
    };

    const handlePhotoSizeChange = (type: keyof PhotoSizesType, dimension: keyof SizeType, value: number) => {
        setPhotoSizes(prev => ({
            ...prev,
            [type]: {
                ...prev[type],
                [dimension]: value
            }
        }));
    };

    const handleEditClick = (area: AreaData) => {
        setEditingArea(area);
        setPopupOpen(true);
    };

    const handleAddClick = () => {
        setEditingArea(null);
        setPopupOpen(true);
    };

    const handlePopupClose = () => {
        setPopupOpen(false);
        setEditingArea(null);
    };

    const handleSaveMediaSettings = async () => {
        const token = localStorage.getItem('token');

        if (!token) {
            toast.error('Please login to save settings');
            return;
        }

        try {
            await CreateMediaSettings({
                photos: photoSizes,
                videos: videoSizes
            }, token);

            toast.success('Media settings saved successfully');
        } catch (error) {
            console.error('Failed to save media settings:', error);
            toast.error('Failed to save media settings. Please try again.');
        }
    };

    const handleStatusChange = async (area: AreaData, status: boolean) => {
        const updatedAreas = areas.map(a =>
            a.uuid === area.uuid ? { ...a, status } : a
        );
        await saveAllAreas(updatedAreas);
        setAreas(updatedAreas);
        toast.success('Status updated successfully');
    };

    return (
        <div>
            <Accordion
                type="multiple"
                defaultValue={["tour", 'size']}
                className="w-full space-y-4 "
            >
                {userType === "admin" && (
                    <AccordionItem value="tour" className="border-none">
                        <AccordionTrigger
                            className={`px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] ${userType}-text text-[18px] font-[600] ${userType === "admin"
                                ? "[&>svg]:text-[#4290E9]"
                                : "[&>svg]:text-[#6BAE41]"
                                }  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current`}
                        >
                            <div
                                className="flex items-center justify-between w-full"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <p>TOUR SETTINGS</p>
                                <div
                                    className="flex items-center gap-x-[10px] pr-[24px] cursor-pointer"
                                    onClick={handleAddClick}
                                >
                                    <p className="text-base font-semibold font-raleway">Add</p>
                                    <Plus
                                        className={`w-[18px] h-[18px] ${userType}-bg text-white rounded-sm`}
                                    />
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="w-full pb-0">
                            <TourSettingTable
                                data={areas}
                                onEdit={handleEditClick}
                                onDelete={(area) => area.uuid && handleDeleteArea(area.uuid)}
                                onStatusChange={handleStatusChange}
                                loading={loading}
                            />
                        </AccordionContent>
                    </AccordionItem>
                )}

                <AccordionItem value="size" className="border-none">
                    <AccordionTrigger
                        className={`px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] ${userType}-text text-[18px] font-[600] ${userType === "admin"
                            ? "[&>svg]:text-[#4290E9]"
                            : "[&>svg]:text-[#6BAE41]"
                            }  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current`}
                    >
                        <div
                            className="flex items-center justify-between w-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <p>FILE SIZE OPTIONS</p>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="w-full pb-0 font-alexandria">
                        <div className="mb-6">
                            <h3 className="text-[14px] text-[#666666] font-[700] mb-3 px-4 h-[54px] bg-[#E4E4E4] flex items-center">PHOTOS</h3>
                            <div className="w-full flex justify-center ">
                                <div className="w-[500px] grid grid-cols-1 gap-4 px-4">
                                    {Object.entries(photoSizes).map(([key, size]) => (
                                        <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                                            <span className="text-[#666666] min-w-[120px]">
                                                {key === 'mls' ? 'MLS' : key.charAt(0).toUpperCase() + key.slice(1)} Photo Slips:
                                            </span>
                                            <div className="flex items-center gap-2">
                                                <div className="relative">
                                                    <Input
                                                        type="number"
                                                        value={size.width}
                                                        onChange={(e) => handlePhotoSizeChange(key as keyof PhotoSizesType, 'width', parseInt(e.target.value) || 0)}
                                                        className='h-[42px] w-[120px] text-[#666666] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]'
                                                    />
                                                    <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none">px</span>
                                                </div>
                                                <span className="text-gray-500">X</span>
                                                <div className="relative">
                                                    <Input
                                                        type="number"
                                                        value={size.height}
                                                        onChange={(e) => handlePhotoSizeChange(key as keyof PhotoSizesType, 'height', parseInt(e.target.value) || 0)}
                                                        className='h-[42px] w-[120px] text-[#666666] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]'
                                                    />
                                                    <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none">px</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mb-6">
                            <h3 className="text-[14px] text-[#666666] font-[700] mb-3 px-4 h-[54px] bg-[#E4E4E4] flex items-center">VIDEO</h3>
                            <div className="w-full flex justify-center ">
                                <div className="w-[500px] grid grid-cols-1 gap-4 px-4">
                                    {Object.entries(videoSizes).map(([key, size]) => (
                                        <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                                            <span className="capitalize text-[#666666] min-w-[120px]">
                                                {key === 'mls' ? 'MLS' : key.charAt(0).toUpperCase() + key.slice(1)} Video Size:
                                            </span>
                                            <div className="flex items-center gap-2">
                                                <div className="relative">
                                                    <Input
                                                        type="number"
                                                        value={size.width}
                                                        onChange={(e) => handleVideoSizeChange(key as keyof VideoSizesType, 'width', parseInt(e.target.value) || 0)}
                                                        className='h-[42px] w-[120px] text-[#666666] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]'
                                                    />
                                                    <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none">px</span>
                                                </div>
                                                <span className="text-gray-500">X</span>
                                                <div className="relative">
                                                    <Input
                                                        type="number"
                                                        value={size.height}
                                                        onChange={(e) => handleVideoSizeChange(key as keyof VideoSizesType, 'height', parseInt(e.target.value) || 0)}
                                                        className='h-[42px] w-[120px] text-[#666666] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]'
                                                    />
                                                    <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none">px</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Save Button */}
                        <div className="w-full flex justify-end mt-6 mb-4 px-4">
                            <button
                                type="button"
                                onClick={handleSaveMediaSettings}
                                className={`w-[200px] h-[44px] ${userType}-bg text-white rounded-[6px] font-[600] text-[16px] hover:opacity-90 transition-opacity`}
                            >
                                Save Changes
                            </button>
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
            <AddAreaPopup
                open={popupOpen}
                setOpen={handlePopupClose}
                onAdd={handleAddArea}
                onEdit={handleEditArea}
                editingArea={editingArea}
            />
        </div>
    );
}