import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { HexColorPicker } from "react-colorful";
import { Order } from "../../orders/page";
import { Textarea } from "@/components/ui/textarea";
import { ReltorIcon } from "@/components/Icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  CircleCheckBig,
  Eye,
  File,
  Mail,
  Phone,
  Wrench,
} from "lucide-react";

interface TourSettingProps {
  orderData: Order | null;
}
const highlights = [
  "$1,275,000",
  "5 Bedrooms",
  "2.5 Bathrooms",
  "2840 Sq. Ft.",
  "Lot 10.1 Acres",
  "MLS# 222887",
];
const CreateFeatureSheet = ({ orderData }: TourSettingProps) => {
  const [background, setBackground] = useState("");
  const [border, setBorder] = useState("");
  const [openColorPicker, setOpenColorPicker] = useState(false);
  const [openColorPicker1, setOpenColorPicker1] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const wrapperRef1 = useRef<HTMLDivElement | null>(null);
  const [avatar_url, setavatar_url] = useState("");
  const AvatarfileInputRef = useRef(null);
  const [AvatarfileName, setAvatarFileName] = useState("");
  const [imageUpload, setImageUpload] = useState<string | null>(null);
  const [imageUploadFileName, setImageUploadFileName] = useState("");
  const imageUploadInputRef = useRef<HTMLInputElement | null>(null);

  console.log(avatar_url, AvatarfileName, AvatarfileInputRef);

  const handleImageUploadChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageUpload(URL.createObjectURL(file));
      setImageUploadFileName(file.name);
    }
  };

  const triggerImageUploadInput = () => {
    imageUploadInputRef.current?.click();
  };

  useEffect(() => {
    if (orderData) {
      //   setAddress(orderData?.property_address)
      //   setPropertyWebsite(orderData?.property?.property_website ?? '')
      //   setMlsProperty(orderData?.property?.mls_property ?? '')
      //   setprice(Number(orderData?.property?.listing_price))
      //   setPropertySize(Number(orderData?.property?.square_footage))
      //   setBedrooms(Number(orderData?.property?.bedrooms))
      //   setBathrooms(Number(orderData?.property?.bathrooms))
      //   setLotSize(Number(orderData?.property?.lot_size))
      //   setYear_constructed(Number(orderData?.property?.year_constructed))
      //   setType(orderData?.property?.property_type)
      //   setDescription(orderData?.property?.description)
      //   setfirst_name(orderData.agent.first_name)
      //   setlast_name(orderData.agent.last_name)
      //   setemail(orderData.agent.email)
      //   setprimary_phone(orderData.agent.primary_phone)
      //   setcompany_name(orderData.agent.company_name)
      setavatar_url(orderData.agent.avatar_url);
      //   setcompany_logo_url(orderData.agent.company_logo_url)
      //   setCompanyLogoFileName(orderData.agent.company_logo)
      setAvatarFileName(orderData.agent.avatar);
      //   setTourActivated(orderData.property?.tour_activated)
    }
  }, [orderData]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        event.target instanceof Node &&
        !wrapperRef.current.contains(event.target)
      ) {
        setOpenColorPicker(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    function handleClickOutside1(event: MouseEvent) {
      if (
        wrapperRef1.current &&
        event.target instanceof Node &&
        !wrapperRef1.current.contains(event.target)
      ) {
        setOpenColorPicker1(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside1);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside1);
    };
  }, []);

  // const triggerFileInput = () => {
  //   if (AvatarfileInputRef.current) {
  //     (AvatarfileInputRef.current as HTMLInputElement).click();
  //   }
  // };
  return (
    <div className="w-full">
      <div className="flex justify-between h-[60px] items-center bg-[#E4E4E4] px-4">
        <div className="">
          <button className="text-center px-4 py-2 text-[13px] w-[164px] h-[32px] transition-colors bg-[#4290E9] text-white  rounded-[6px] font-[500]">
            Download PDF
          </button>
        </div>
        <div className="text-center">
          <div className="text-[16px] font-alexandria font-bold text-[#4290E9]">
            HDR Stills
          </div>
          <div className="text-[12px] font-alexandria font-normal text-[#7D7D7D]">
            20 Photos
          </div>
        </div>
        <div className="flex gap-3">
          <div className="text-center">
            <div className="text-[24px] font-alexandria font-normal leading-[18px] text-[#4290E9]">
              $155.00
            </div>
            <div className="text-[12px] font-alexandria font-normal text-[#7D7D7D]">
              25 Printed Copies
            </div>
          </div>
          <button className="text-center px-4 py-2 text-[13px] w-[133px] h-[32px] transition-colors bg-[#4290E9] text-white  rounded-[6px] font-[500]">
            Paid
          </button>
        </div>
      </div>

      <form>
        <Accordion
          type="multiple"
          defaultValue={["FeatureSheetSettings", "FeatureSheetPreview"]}
          className="w-full space-y-4"
        >
          <AccordionItem value="FeatureSheetSettings">
            <AccordionTrigger className=" overflow-visible px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] text-[#4290E9] text-[18px] font-[600] uppercase [&>svg]:text-[#4290E9]  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current">
              General Information
            </AccordionTrigger>
            <AccordionContent className="grid gap-4 !overflow-visible">
              <div className="w-full flex flex-col items-center">
                <div className="w-[656px] mt-3">
                  <div className="col-span-2">
                    <label htmlFor="">Template</label>
                    <Select>
                      <SelectTrigger className="w-full h-[42px] bg-[#EEEEEE] mt-[12px] border border-[#BBBBBB]">
                        <SelectValue placeholder="Select Priority Hosted Expiry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="BCFP Standard">
                          BCFP Standard
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 mt-4 gap-3">
                    <div ref={wrapperRef} className="relative w-full ">
                      <label
                        htmlFor="bgcolor"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Primary Color{" "}
                        {/* <span className="text-red-500">*</span> */}
                      </label>

                      <div className="relative w-full mt-2">
                        {/* Left-side # symbol */}
                        <span
                          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-700"
                          style={{
                            color: `#${background || ""}`,
                          }}
                        >
                          #
                        </span>

                        <Input
                          id="bgcolor"
                          value={background}
                          onFocus={() => setOpenColorPicker(true)}
                          onClick={() => setOpenColorPicker(true)}
                          onChange={(e) => {
                            const value = e.target.value
                              .replace(/[^0-9a-fA-F]/g, "")
                              .slice(0, 6);
                            setBackground(value);
                          }}
                          className="pl-6 pr-10 w-full h-[42px] bg-[#E4E4E4] border border-[#BBBBBB]"
                          maxLength={6}
                          style={{
                            color: `#${background || ""}`,
                          }}
                        />
                      </div>

                      {openColorPicker && (
                        <div className="absolute z-10 mt-2 rounded shadow-md border border-gray-300 bg-white p-3">
                          <HexColorPicker
                            className="!w-[175px]"
                            color={`#${background}`}
                            onChange={(newColor) =>
                              setBackground(newColor.replace(/^#/, ""))
                            }
                          />
                        </div>
                      )}
                      {/* {fieldErrors.background_color && (
                      <p className="text-red-500 text-[10px] mt-1">
                        {fieldErrors.background_color[0]}
                      </p>
                    )} */}
                    </div>
                    <div ref={wrapperRef1} className="relative w-full ">
                      <label
                        htmlFor="brcolor"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Secondary Color
                        {/* <span className="text-red-500">*</span> */}
                      </label>
                      <div className="relative w-full mt-2">
                        {/* Left-side # symbol */}
                        <span
                          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-700"
                          style={{ color: `#${border || ""}` }}
                        >
                          #
                        </span>

                        {/* Input field */}
                        <Input
                          id="brcolor"
                          value={border}
                          onFocus={() => setOpenColorPicker1(true)}
                          onClick={() => setOpenColorPicker1(true)}
                          onChange={(e) => {
                            const value = e.target.value
                              .replace(/[^0-9a-fA-F]/g, "")
                              .slice(0, 6);
                            setBorder(value);
                          }}
                          className="pl-6 pr-10 w-full h-[42px] bg-[#E4E4E4] border border-[#BBBBBB]"
                          maxLength={6}
                          style={{ color: `#${border || ""}` }}
                        />
                      </div>

                      {openColorPicker1 && (
                        <div className="absolute z-10 mt-2 rounded shadow-md border border-gray-300 bg-white p-3">
                          <HexColorPicker
                            className="!w-[175px]"
                            color={`#${border}`}
                            onChange={(newColor) =>
                              setBorder(newColor.replace(/^#/, ""))
                            }
                          />
                        </div>
                      )}
                      {/* {fieldErrors.border_color && (
                      <p className="text-red-500 text-[10px] mt-1">
                        {fieldErrors.border_color[0]}
                      </p>
                    )} */}
                    </div>
                  </div>
                  {/* <div>
                    <div className="flex h-[128px] items-end gap-x-[6px]">
                      {avatar_url ? (
                        <div className="w-[193px] h-[128px] object-cover border rounded-[6px] overflow-hidden">
                          <Image
                            unoptimized
                            src={avatar_url}
                            alt="Avatar"
                            width={193}
                            height={128}
                            className=""
                          />
                        </div>
                      ) : (
                        <div className="w-[193px] h-[128px] bg-[#E4E4E4] rounded-[6px]"></div>
                      )}
                      <div className="">
                        <div className="flex flex-col gap-3 justify-between">
                          <div className="">
                            <button className="px-4 py-2 bg-[#E4E4E4] text-base font-normal w-[156px] h-full rounded-[6px] text-[#666666] border border-[#A8A8A8]">
                              Choose Image
                            </button>
                          </div>
                          <div className="flex items-center bg-gray-100 border border-[#A8A8A8] justify-between rounded-[8px] shadow-inner w-full h-10 overflow-hidden">
                            <span className="bg-[#EEEEEE] max-w-[300px] text-[16px] font-normal py-2 w-full h-full px-4 focus:outline-none truncate whitespace-nowrap overflow-hidden">
                              {AvatarfileName}
                            </span>
                            <button
                              type="button"
                              onClick={triggerFileInput}
                              className="px-4 bg-[#E4E4E4] text-base font-normal w-[156px] h-full text-[#7D7D7D] border-l border-[#A8A8A8]"
                            >
                              Upload Image
                            </button>
                          </div>
                        </div>
                        <input
                          type="file"
                          accept="image/png, image/jpeg"
                          ref={AvatarfileInputRef}
                          // onChange={handleFileChange}
                          className="hidden"
                        />
                      </div>
                    </div>
                    <p className="text-[10px] text-[#4290E9] ">
                      1440 x 581, PNG or JPG
                    </p>
                  </div> */}

                  <div className="mt-4">
                    <label htmlFor="" className="text-[#666666] ">
                      Header Image
                    </label>
                    <div className="flex gap-3">
                      <div className="flex h-[128px] items-end gap-x-[6px]">
                        {imageUpload ? (
                          <div className="w-[193px] h-[128px] object-cover border rounded-[6px] overflow-hidden">
                            <Image
                              unoptimized
                              src={imageUpload}
                              alt="Image Preview"
                              width={193}
                              height={128}
                              className="object-cover w-full h-auto"
                            />
                          </div>
                        ) : (
                          <div className="w-[193px] h-[128px] bg-[#E4E4E4] rounded-[6px]"></div>
                        )}
                      </div>

                      <div className="flex flex-1 w-full">
                        <div className="flex flex-col gap-3 justify-between w-full">
                          <div>
                            <button
                              type="button"
                              onClick={triggerImageUploadInput}
                              className="px-4 py-2 bg-[#E4E4E4] text-base font-normal w-[156px] h-full rounded-[6px] text-[#666666] border border-[#A8A8A8]"
                            >
                              Choose Image
                            </button>
                          </div>
                          <div className="flex items-center bg-gray-100 border border-[#A8A8A8] justify-between rounded-[8px] shadow-inner w-full h-10 overflow-hidden">
                            <span className="bg-[#EEEEEE] max-w-[300px] text-[16px] font-normal py-2 w-full h-full px-4 truncate whitespace-nowrap overflow-hidden">
                              {imageUploadFileName}
                            </span>
                            <button
                              type="button"
                              onClick={triggerImageUploadInput}
                              className="px-4 bg-[#E4E4E4] text-base font-normal w-[156px] h-full text-[#7D7D7D] border-l border-[#A8A8A8]"
                            >
                              Upload Image
                            </button>
                          </div>
                          <input
                            type="file"
                            accept="image/png, image/jpeg"
                            ref={imageUploadInputRef}
                            onChange={handleImageUploadChange}
                            className="hidden"
                          />
                        </div>
                      </div>
                    </div>
                    <p className="text-[10px] text-[#4290E9] ">
                      1440 x 581, PNG or JPG
                    </p>
                  </div>

                  <div className="grid grid-cols-2 mt-4 gap-3">
                    <div>
                      <label htmlFor="">Key Highlight 1</label>
                      <Input
                        value=""
                        // onChange={(e) => setParkingSpots(e.target.value)}
                        placeholder=""
                        className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                        type="text"
                      />
                    </div>
                    <div>
                      <label htmlFor="">Key Highlight 2</label>
                      <Input
                        value=""
                        // onChange={(e) => setParkingSpots(e.target.value)}
                        placeholder=""
                        className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                        type="text"
                      />
                    </div>
                    <div>
                      <label htmlFor="">Key Highlight 3</label>
                      <Input
                        value=""
                        // onChange={(e) => setParkingSpots(e.target.value)}
                        placeholder=""
                        className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                        type="text"
                      />
                    </div>
                    <div>
                      <label htmlFor="">Key Highlight 4</label>
                      <Input
                        value=""
                        // onChange={(e) => setParkingSpots(e.target.value)}
                        placeholder=""
                        className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                        type="text"
                      />
                    </div>
                    <div>
                      <label htmlFor="">Key Highlight 5</label>
                      <Input
                        value=""
                        // onChange={(e) => setParkingSpots(e.target.value)}
                        placeholder=""
                        className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                        type="text"
                      />
                    </div>
                    <div>
                      <label htmlFor="">Key Highlight 6</label>
                      <Input
                        value=""
                        // onChange={(e) => setParkingSpots(e.target.value)}
                        placeholder=""
                        className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                        type="text"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 mt-4 gap-0">
                    <div>
                      <label htmlFor="">Property Notes</label>
                      <Input
                        value=""
                        // onChange={(e) => setParkingSpots(e.target.value)}
                        placeholder="Title"
                        className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                        type="text"
                      />
                    </div>
                    <div>
                      <Textarea
                        value=""
                        placeholder=""
                        className="h-[113px] resize-none bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label htmlFor="" className="text-[#666666] ">
                      Featured Image 1
                    </label>
                    <div className="flex gap-3">
                      <div className="flex h-[128px] items-end gap-x-[6px]">
                        {imageUpload ? (
                          <div className="w-[193px] h-[128px] object-cover border rounded-[6px] overflow-hidden">
                            <Image
                              unoptimized
                              src={imageUpload}
                              alt="Image Preview"
                              width={193}
                              height={128}
                              className="object-cover w-full h-auto"
                            />
                          </div>
                        ) : (
                          <div className="w-[193px] h-[128px] bg-[#E4E4E4] rounded-[6px]"></div>
                        )}
                      </div>

                      <div className="flex flex-1 w-full">
                        <div className="flex flex-col gap-3 justify-between w-full">
                          <div>
                            <button
                              type="button"
                              onClick={triggerImageUploadInput}
                              className="px-4 py-2 bg-[#E4E4E4] text-base font-normal w-[156px] h-full rounded-[6px] text-[#666666] border border-[#A8A8A8]"
                            >
                              Choose Image
                            </button>
                          </div>
                          <div className="flex items-center bg-gray-100 border border-[#A8A8A8] justify-between rounded-[8px] shadow-inner w-full h-10 overflow-hidden">
                            <span className="bg-[#EEEEEE] max-w-[300px] text-[16px] font-normal py-2 w-full h-full px-4 truncate whitespace-nowrap overflow-hidden">
                              {imageUploadFileName}
                            </span>
                            <button
                              type="button"
                              onClick={triggerImageUploadInput}
                              className="px-4 bg-[#E4E4E4] text-base font-normal w-[156px] h-full text-[#7D7D7D] border-l border-[#A8A8A8]"
                            >
                              Upload Image
                            </button>
                          </div>
                          <input
                            type="file"
                            accept="image/png, image/jpeg"
                            ref={imageUploadInputRef}
                            onChange={handleImageUploadChange}
                            className="hidden"
                          />
                        </div>
                      </div>
                    </div>
                    <p className="text-[10px] text-[#4290E9] ">
                      1440 x 581, PNG or JPG
                    </p>
                  </div>

                  <div className="mt-4">
                    <label htmlFor="" className="text-[#666666] ">
                      Featured Image 2
                    </label>
                    <div className="flex gap-3">
                      <div className="flex h-[128px] items-end gap-x-[6px]">
                        {imageUpload ? (
                          <div className="w-[193px] h-[128px] object-cover border rounded-[6px] overflow-hidden">
                            <Image
                              unoptimized
                              src={imageUpload}
                              alt="Image Preview"
                              width={193}
                              height={128}
                              className="object-cover w-full h-auto"
                            />
                          </div>
                        ) : (
                          <div className="w-[193px] h-[128px] bg-[#E4E4E4] rounded-[6px]"></div>
                        )}
                      </div>

                      <div className="flex flex-1 w-full">
                        <div className="flex flex-col gap-3 justify-between w-full">
                          <div>
                            <button
                              type="button"
                              onClick={triggerImageUploadInput}
                              className="px-4 py-2 bg-[#E4E4E4] text-base font-normal w-[156px] h-full rounded-[6px] text-[#666666] border border-[#A8A8A8]"
                            >
                              Choose Image
                            </button>
                          </div>
                          <div className="flex items-center bg-gray-100 border border-[#A8A8A8] justify-between rounded-[8px] shadow-inner w-full h-10 overflow-hidden">
                            <span className="bg-[#EEEEEE] max-w-[300px] text-[16px] font-normal py-2 w-full h-full px-4 truncate whitespace-nowrap overflow-hidden">
                              {imageUploadFileName}
                            </span>
                            <button
                              type="button"
                              onClick={triggerImageUploadInput}
                              className="px-4 bg-[#E4E4E4] text-base font-normal w-[156px] h-full text-[#7D7D7D] border-l border-[#A8A8A8]"
                            >
                              Upload Image
                            </button>
                          </div>
                          <input
                            type="file"
                            accept="image/png, image/jpeg"
                            ref={imageUploadInputRef}
                            onChange={handleImageUploadChange}
                            className="hidden"
                          />
                        </div>
                      </div>
                    </div>
                    <p className="text-[10px] text-[#4290E9] ">
                      1440 x 581, PNG or JPG
                    </p>
                  </div>

                  <div className="mt-4">
                    <label htmlFor="" className="text-[#666666] ">
                      Featured Image 3
                    </label>
                    <div className="flex gap-3">
                      <div className="flex h-[128px] items-end gap-x-[6px]">
                        {imageUpload ? (
                          <div className="w-[193px] h-[128px] object-cover border rounded-[6px] overflow-hidden">
                            <Image
                              unoptimized
                              src={imageUpload}
                              alt="Image Preview"
                              width={193}
                              height={128}
                              className="object-cover w-full h-auto"
                            />
                          </div>
                        ) : (
                          <div className="w-[193px] h-[128px] bg-[#E4E4E4] rounded-[6px]"></div>
                        )}
                      </div>

                      <div className="flex flex-1 w-full">
                        <div className="flex flex-col gap-3 justify-between w-full">
                          <div>
                            <button
                              type="button"
                              onClick={triggerImageUploadInput}
                              className="px-4 py-2 bg-[#E4E4E4] text-base font-normal w-[156px] h-full rounded-[6px] text-[#666666] border border-[#A8A8A8]"
                            >
                              Choose Image
                            </button>
                          </div>
                          <div className="flex items-center bg-gray-100 border border-[#A8A8A8] justify-between rounded-[8px] shadow-inner w-full h-10 overflow-hidden">
                            <span className="bg-[#EEEEEE] max-w-[300px] text-[16px] font-normal py-2 w-full h-full px-4 truncate whitespace-nowrap overflow-hidden">
                              {imageUploadFileName}
                            </span>
                            <button
                              type="button"
                              onClick={triggerImageUploadInput}
                              className="px-4 bg-[#E4E4E4] text-base font-normal w-[156px] h-full text-[#7D7D7D] border-l border-[#A8A8A8]"
                            >
                              Upload Image
                            </button>
                          </div>
                          <input
                            type="file"
                            accept="image/png, image/jpeg"
                            ref={imageUploadInputRef}
                            onChange={handleImageUploadChange}
                            className="hidden"
                          />
                        </div>
                      </div>
                    </div>
                    <p className="text-[10px] text-[#4290E9] ">
                      1440 x 581, PNG or JPG
                    </p>
                  </div>

                  <div className="grid grid-cols-1 mt-4 gap-0">
                    <div>
                      <label htmlFor="">Expanded Detail 1</label>
                      <Input
                        value=""
                        // onChange={(e) => setParkingSpots(e.target.value)}
                        placeholder="Title"
                        className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                        type="text"
                      />
                    </div>
                    <div>
                      <Textarea
                        value=""
                        placeholder=""
                        className="h-[113px] resize-none bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 mt-4 gap-0">
                    <div>
                      <label htmlFor="">Expanded Detail 2</label>
                      <Input
                        value=""
                        // onChange={(e) => setParkingSpots(e.target.value)}
                        placeholder="Title"
                        className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                        type="text"
                      />
                    </div>
                    <div>
                      <Textarea
                        value=""
                        placeholder=""
                        className="h-[113px] resize-none bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 mt-4 gap-3">
                    <div className="flex flex-col">
                      <label htmlFor="">Highlight 1</label>
                      <Input
                        value=""
                        // onChange={(e) => setParkingSpots(e.target.value)}
                        placeholder="Title"
                        className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                        type="text"
                      />
                      <div className="flex gap-2">
                        <Select>
                          <SelectTrigger className="w-[100px] h-[42px] bg-[#EEEEEE] mt-[12px] border border-[#BBBBBB]">
                            <SelectValue placeholder="S" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="BCFP Standard">
                              BCFP Standard
                            </SelectItem>
                          </SelectContent>
                        </Select>

                        <Input
                          value=""
                          placeholder="Value"
                          className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                          type="text"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="">Highlight 2</label>
                      <Input
                        value=""
                        // onChange={(e) => setParkingSpots(e.target.value)}
                        placeholder="Title"
                        className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                        type="text"
                      />
                      <div className="flex gap-2">
                        <Select>
                          <SelectTrigger className="w-[100px] h-[42px] bg-[#EEEEEE] mt-[12px] border border-[#BBBBBB]">
                            <SelectValue placeholder="S" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="BCFP Standard">
                              BCFP Standard
                            </SelectItem>
                          </SelectContent>
                        </Select>

                        <Input
                          value=""
                          placeholder="Value"
                          className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                          type="text"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="">Highlight 3</label>
                      <Input
                        value=""
                        // onChange={(e) => setParkingSpots(e.target.value)}
                        placeholder="Title"
                        className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                        type="text"
                      />
                      <div className="flex gap-2">
                        <Select>
                          <SelectTrigger className="w-[100px] h-[42px] bg-[#EEEEEE] mt-[12px] border border-[#BBBBBB]">
                            <SelectValue placeholder="S" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="BCFP Standard">
                              BCFP Standard
                            </SelectItem>
                          </SelectContent>
                        </Select>

                        <Input
                          value=""
                          placeholder="Value"
                          className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                          type="text"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="">Highlight 4</label>
                      <Input
                        value=""
                        // onChange={(e) => setParkingSpots(e.target.value)}
                        placeholder="Title"
                        className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                        type="text"
                      />
                      <div className="flex gap-2">
                        <Select>
                          <SelectTrigger className="w-[100px] h-[42px] bg-[#EEEEEE] mt-[12px] border border-[#BBBBBB]">
                            <SelectValue placeholder="S" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="BCFP Standard">
                              BCFP Standard
                            </SelectItem>
                          </SelectContent>
                        </Select>

                        <Input
                          value=""
                          placeholder="Value"
                          className="h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]"
                          type="text"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <h2 className="text-[#4290E9] font-semibold text-[18px]">
                      Printing Options
                    </h2>
                    <div className="grid grid-cols-2 mt-4 gap-3">
                      <div className="">
                        <label htmlFor="">Page Dimension</label>
                        <Select>
                          <SelectTrigger className="w-full h-[42px] bg-[#EEEEEE] mt-[12px] border border-[#BBBBBB]">
                            <SelectValue placeholder="8.5x11 inches (standard)" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="8.5x11 inches (standard)">
                              8.5x11 inches (standard)
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="">
                        <label htmlFor="">Paper Type</label>
                        <Select>
                          <SelectTrigger className="w-full h-[42px] bg-[#EEEEEE] mt-[12px] border border-[#BBBBBB]">
                            <SelectValue placeholder="Glosssy" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Glosssy">Glosssy</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-4 justify-center">
                    <div className="text-center">
                      <div className="text-[24px] font-alexandria font-normal leading-[18px] text-[#4290E9]">
                        $155.00
                      </div>
                      <div className="text-[12px] font-alexandria font-normal text-[#7D7D7D]">
                        25 Printed Copies
                      </div>
                    </div>
                    <button className="text-center px-4 py-2 text-[13px] w-[133px] h-[32px] transition-colors bg-[#8E8E8E] text-white leading-3 rounded-[6px] font-[500]">
                      Upgrade Plan
                    </button>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="FeatureSheetPreview">
            <AccordionTrigger className="px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] text-[#4290E9] text-[18px] font-[600] uppercase [&>svg]:text-[#4290E9]  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current">
              Feature Sheet Preview
            </AccordionTrigger>
            <AccordionContent className="grid gap-4">
              <div className="w-full items-center justify-center">
                <div className="bg-[#4290E9] h-[221px] w-full flex items-center justify-between px-5">
                  <div className="">
                    <ReltorIcon />
                  </div>

                  <div className="flex gap-[60px] items-center">
                    <div className="flex flex-col font-alexandria gap-10 text-right">
                      <div className="font-bold text-[26px] text-[#F2F2F2] ">
                        Offered at
                      </div>
                      <div className="text-[80px] font-light text-[#F2F2F2]">
                        $1,275,000
                      </div>
                    </div>

                    <div className="flex gap-5 items-center font-alexandria">
                      <div className="">
                        <Avatar className="h-[80px] w-[80px]">
                          <AvatarImage src="https://github.com/shadcn.png" />
                          <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                      </div>
                      <div className="text-[16px] font-normal text-[#F2F2F2]">
                        <div>Realtor</div>
                        <div>Kira Kiravarga</div>
                        <div>Kira Realtor Services</div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Phone className="text-transparent fill-white" />
                        <Mail className="text-white " />
                        {/* <LinkedinIcon className=" text-transparent fill-white" /> */}
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <Image
                    src="/featuresheetimage.png"
                    alt="logo"
                    width={72}
                    height={72}
                    className="w-full h-auto"
                  />
                </div>
                <div className="flex px-5 py-4 mt-4 gap-3">
                  <div className="flex flex-col w-[30%]">
                    <label
                      htmlFor="Key Highlight"
                      className="text-[#4290E9] text-[36px] font-light"
                    >
                      Key Highlight
                    </label>
                    <div className="grid grid-cols-2 gap-y-5 gap-x-6 mt-[48px]">
                      {highlights.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-5 font-alexandria"
                        >
                          <span className="w-[20px] h-[20px] bg-blue-500 rounded-full"></span>
                          <span className="text-[20px] text-[#303030] font-light">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col w-[70%] gap-[48px] font-alexandria">
                    <label
                      htmlFor="Key Highlight"
                      className="text-[#4290E9] text-[36px] font-light"
                    >
                      Property Notes
                    </label>
                    <div className="text-[20px] text-[#303030] font-light leading-[100%]">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                      ullamco laboris nisi ut aliquip ex ea commodo consequat.
                      Duis aute irure dolor in reprehenderit in voluptate velit
                      esse cillum dolore eu fugiat nulla pariatur. Excepteur
                      sint occaecat cupidatat non proident, sunt in culpa qui
                      officia deserunt mollit anim id est laborum.
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 mt-4">
                  <Image
                    src="/featuresheetimage1.png"
                    alt="logo"
                    width={72}
                    height={72}
                    className="w-full h-auto"
                  />
                  <Image
                    src="/featuresheetimage1.png"
                    alt="logo"
                    width={72}
                    height={72}
                    className="w-full h-auto"
                  />
                  <Image
                    src="/featuresheetimage1.png"
                    alt="logo"
                    width={72}
                    height={72}
                    className="w-full h-auto"
                  />
                </div>
                <div className="flex gap-5 px-5 py-10">
                  <div className="flex flex-col w-[50%] gap-[48px] font-alexandria">
                    <label
                      htmlFor="Key Highlight"
                      className="text-[#4290E9] text-[36px] font-light"
                    >
                      Property Notes
                    </label>
                    <div className="text-[20px] text-[#303030] font-light leading-[100%]">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                      ullamco laboris nisi ut aliquip ex ea commodo consequat.
                      Duis aute irure dolor in reprehenderit in voluptate velit
                      esse cillum dolore eu fugiat nulla pariatur. Excepteur
                      sint occaecat cupidatat non proident, sunt in culpa qui
                      officia deserunt mollit anim id est laborum.
                    </div>
                  </div>
                  <div className="flex flex-col w-[50%] gap-[48px] font-alexandria">
                    <label
                      htmlFor="Key Highlight"
                      className="text-[#4290E9] text-[36px] font-light"
                    >
                      Property Notes
                    </label>
                    <div className="text-[20px] text-[#303030] font-light leading-[100%]">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                      ullamco laboris nisi ut aliquip ex ea commodo consequat.
                      Duis aute irure dolor in reprehenderit in voluptate velit
                      esse cillum dolore eu fugiat nulla pariatur. Excepteur
                      sint occaecat cupidatat non proident, sunt in culpa qui
                      officia deserunt mollit anim id est laborum.
                    </div>
                  </div>
                </div>

                <div className="flex justify-between px-5 py-10 ">
                  <div className="flex flex-col items-center gap-6 font-alexandria w-[300px]">
                    <label
                      htmlFor="Key Highlight"
                      className="text-[#4290E9] text-[36px] font-light"
                    >
                      Highlight
                    </label>
                    <div className="text-[20px] justify-center self-center">
                      <Eye className="text-[#4290E9] w-11 h-11" />
                    </div>
                    <div className="text-[20px] text-[#303030] font-light leading-[100%]">
                      Value
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-6 font-alexandria w-[300px]">
                    <label
                      htmlFor="Key Highlight"
                      className="text-[#4290E9] text-[36px] font-light"
                    >
                      Highlight
                    </label>
                    <div className="text-[20px] justify-center self-center">
                      <Wrench className="text-[#4290E9] w-11 h-11" />
                    </div>
                    <div className="text-[20px] text-[#303030] font-light leading-[100%]">
                      Value
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-6 font-alexandria w-[300px]">
                    <label
                      htmlFor="Key Highlight"
                      className="text-[#4290E9] text-[36px] font-light"
                    >
                      Highlight
                    </label>
                    <div className="text-[20px] justify-center self-center">
                      <CircleCheckBig className="text-[#4290E9] w-11 h-11" />
                    </div>
                    <div className="text-[20px] text-[#303030] font-light leading-[100%]">
                      Value
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-6 font-alexandria w-[300px]">
                    <label
                      htmlFor="Key Highlight"
                      className="text-[#4290E9] text-[36px] font-light"
                    >
                      Highlight
                    </label>
                    <div className="text-[20px] justify-center self-center">
                      <File className="text-[#4290E9] w-11 h-11" />
                    </div>
                    <div className="text-[20px] text-[#303030] font-light leading-[100%]">
                      Value
                    </div>
                  </div>
                </div>

                <div className="flex justify-between px-5 py-10 bg-[#4290E9] font-alexandria">
                  <div className="flex flex-col gap-5">
                    <label
                      htmlFor=""
                      className="text-[#F2F2F2] text-[16px] font-bold "
                    >Contact</label>
                    <div className="text-[16px] text-[#F2F2F2] font-light leading-[100%]">
                      Realtor contact info
                    </div>
                    <div className="text-[16px] text-[#F2F2F2] font-light leading-[100%]">
                      CTA
                    </div>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </form>
    </div>
  );
};

export default CreateFeatureSheet;
