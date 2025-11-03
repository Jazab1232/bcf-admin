import { House, Pencil, Trash, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import React, { useRef, useState } from "react";
import { Order } from "../../orders/page";
import "../../../globals.css";
import StyledInput from "./StyledInput";

interface BcfpStandard {
  orderData: Order | null;
}
const BcfpStandard = ({}: BcfpStandard) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [propertyName, setPropertyName] = useState("");
  const [amount, setAmount] = useState("");
  const [byLawRestrictions, setByLawRestrictions] = useState("");
  const [maintenanceFees, setMaintenanceFees] = useState("");
  const [maintenanceFeesInclude, setMaintenanceFeesInclude] = useState("");
  const [featuresIncluded, setFeaturesIncluded] = useState("");
  const [siteInfluences, setSiteInfluences] = useState("");
  const [amenities, setAmenities] = useState("");
  const [mlsNumber, setMlsNumber] = useState("");
  const [view, setView] = useState("");
  const [bedroom, setBedroom] = useState("");
  const [bathroom, setBathroom] = useState("");
  const [sqft, setSqft] = useState("");
  const [builtYear, setBuiltYear] = useState("");
  const [description, setDescription] = useState("");
  const [addressCode, setAddressCode] = useState("");
  const [roadName, setRoadName] = useState("");
  const [cityLine, setCityLine] = useState("");

  // --- images States ---
  const [images, setImages] = useState({
    image1: null as string | null,
    image2: null as string | null,
    image3: null as string | null,
    image4: null as string | null,
    image5: null as string | null,
    image6: null as string | null,
    image7: null as string | null,
    image8: null as string | null,
    image9: null as string | null,
    image10: null as string | null,
    image11: null as string | null,
    image12: null as string | null,
    image13: null as string | null,
  });

  const [scale, setScale] = useState({
    image1: 1,
    image2: 1,
    image3: 1,
    image4: 1,
    image5: 1,
    image6: 1,
    image7: 1,
    image8: 1,
    image9: 1,
    image10: 1,
    image11: 1,
    image12: 1,
    image13: 1,
  });

  const [position, setPosition] = useState({
    image1: { x: 0, y: 0 },
    image2: { x: 0, y: 0 },
    image3: { x: 0, y: 0 },
    image4: { x: 0, y: 0 },
    image5: { x: 0, y: 0 },
    image6: { x: 0, y: 0 },
    image7: { x: 0, y: 0 },
    image8: { x: 0, y: 0 },
    image9: { x: 0, y: 0 },
    image10: { x: 0, y: 0 },
    image11: { x: 0, y: 0 },
    image12: { x: 0, y: 0 },
    image13: { x: 0, y: 0 },
  });

  const [dragging, setDragging] = useState({
    image1: false,
    image2: false,
    image3: false,
    image4: false,
    image5: false,
    image6: false,
    image7: false,
    image8: false,
    image9: false,
    image10: false,
    image11: false,
    image12: false,
    image13: false,
  });

  const lastPosition = useRef({
    image1: { x: 0, y: 0 },
    image2: { x: 0, y: 0 },
    image3: { x: 0, y: 0 },
    image4: { x: 0, y: 0 },
    image5: { x: 0, y: 0 },
    image6: { x: 0, y: 0 },
    image7: { x: 0, y: 0 },
    image8: { x: 0, y: 0 },
    image9: { x: 0, y: 0 },
    image10: { x: 0, y: 0 },
    image11: { x: 0, y: 0 },
    image12: { x: 0, y: 0 },
    image13: { x: 0, y: 0 },
  });

  // --- Refs ---
  const fileInputRef1 = useRef<HTMLInputElement | null>(null);
  const fileInputRef2 = useRef<HTMLInputElement | null>(null);
  const fileInputRef3 = useRef<HTMLInputElement | null>(null);
  const fileInputRef4 = useRef<HTMLInputElement | null>(null);
  const fileInputRef5 = useRef<HTMLInputElement | null>(null);
  const fileInputRef6 = useRef<HTMLInputElement | null>(null);
  const fileInputRef7 = useRef<HTMLInputElement | null>(null);
  const fileInputRef8 = useRef<HTMLInputElement | null>(null);
  const fileInputRef9 = useRef<HTMLInputElement | null>(null);
  const fileInputRef10 = useRef<HTMLInputElement | null>(null);
  const fileInputRef11 = useRef<HTMLInputElement | null>(null);
  const fileInputRef12 = useRef<HTMLInputElement | null>(null);
  const fileInputRef13 = useRef<HTMLInputElement | null>(null);

  // --- Handlers ---
  const handleImageChange = (
    key: keyof typeof images,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setImages((prev) => ({ ...prev, [key]: url }));
    }
  };

  const handleDelete = (
    key: keyof typeof images,
    ref: React.RefObject<HTMLInputElement | null>
  ) => {
    setImages((prev) => ({ ...prev, [key]: null }));
    setScale((prev) => ({ ...prev, [key]: 1 }));
    setPosition((prev) => ({ ...prev, [key]: { x: 0, y: 0 } }));
    if (ref.current) ref.current.value = "";
  };

  const handleZoom = (key: keyof typeof images, direction: "in" | "out") => {
    setScale((prev) => {
      const newScale = direction === "in" ? prev[key] + 0.1 : prev[key] - 0.1;
      const bounded = Math.min(Math.max(newScale, 1), 3);
      if (bounded <= 1) {
        setPosition((p) => ({ ...p, [key]: { x: 0, y: 0 } }));
      }
      return { ...prev, [key]: bounded };
    });
  };

  const handleMouseDown = (key: keyof typeof images, e: React.MouseEvent) => {
    if (scale[key] <= 1) return;
    setDragging((prev) => ({ ...prev, [key]: true }));
    lastPosition.current[key] = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (key: keyof typeof images, e: React.MouseEvent) => {
    if (!dragging[key]) return;
    const dx = e.clientX - lastPosition.current[key].x;
    const dy = e.clientY - lastPosition.current[key].y;

    setPosition((prev) => ({
      ...prev,
      [key]: { x: prev[key].x + dx, y: prev[key].y + dy },
    }));

    lastPosition.current[key] = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = (key: keyof typeof images) => {
    setDragging((prev) => ({ ...prev, [key]: false }));
  };

  const handleMouseLeave = (key: keyof typeof images) => {
    setDragging((prev) => ({ ...prev, [key]: false }));
  };

  return (
    <div className="w-full items-center justify-center font-alexandria">
      <div className="relative w-full flex flex-col">
        <svg
          viewBox="0 0 631.26 828.16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          className="w-full h-full"
        >
          <g clipPath="url(#clip0_0_1)">
            <path
              d="M0 105.16L631.263 91.0749L630 398.2C630 398.2 586.956 68.8079 0 161.32V105.16Z"
              fill="#00AEEF"
            />
          </g>
          <mask
            id="mask0_0_1"
            style={{
              maskType: "luminance",
            }}
            maskUnits="userSpaceOnUse"
            x={0}
            y={0}
            width={630}
            height={390}
          >
            <path
              d="M0 0L0.796 141.262C589.63 61.577 630 389.2 630 389.2V0H0Z"
              fill="white"
            />
          </mask>
          <g mask="url(#mask0_0_1)">
            <rect width={630} height={390} fill="url(#pattern0_0_1)" />
          </g>
          <path
            d="M630 796.04L4.403 809.819L0 485C0 485 43.044 816.552 630 724.04V796.04Z"
            fill="#00AEEF"
          />
          <mask
            id="mask1_0_1"
            style={{
              maskType: "luminance",
            }}
            maskUnits="userSpaceOnUse"
            x={0}
            y={491}
            width={630}
            height={338}
          >
            <path
              d="M0 828.16H630V742.76C41.165 822.446 0.796 491.856 0.796 491.856L0 828.16Z"
              fill="white"
            />
          </mask>
          <g mask="url(#mask1_0_1)">
            <rect y={491.16} width={630} height={337} fill="url(#pattern1_0_1)" />
          </g>
          <defs>
            <pattern
              id="pattern0_0_1"
              patternContentUnits="objectBoundingBox"
              width={1}
              height={1}
            >
              <use xlinkHref="#image0_0_1" transform="scale(0.0015873 0.0025641)" />
            </pattern>
            <pattern
              id="pattern1_0_1"
              patternContentUnits="objectBoundingBox"
              width={1}
              height={1}
            >
              <use xlinkHref="#image1_0_1" transform="scale(0.0015873 0.00296736)" />
            </pattern>
            <clipPath id="clip0_0_1">
              <rect
                width={630}
                height={307.13}
                fill="white"
                transform="translate(0 91.0699)"
              />
            </clipPath>
            <image
              id="image0_0_1"
              width={630}
              height={390}
              preserveAspectRatio="none"
              xlinkHref="data:image/png;base64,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"
            />
            <image
              id="image1_0_1"
              width={630}
              height={337}
              preserveAspectRatio="none"
              xlinkHref="data:image/png;base64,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"
            />
          </defs>
        </svg>
        <div className=""> </div>
      </div>
      <div>
        
      </div>

      <div className="flex items-stretch ">
        <div
          className="w-1/2 flex flex-col relative overflow-hidden items-center justify-center  p-[50px]"
          style={{ background: "#2AA5B9" }}
        >
          <div
            className="h-[640px] w-full group relative overflow-hidden"
            onMouseDown={(e) => handleMouseDown("image1", e)}
            onMouseMove={(e) => handleMouseMove("image1", e)}
            onMouseUp={() => handleMouseUp("image1")}
            onMouseLeave={() => handleMouseLeave("image1")}
          >
            {images.image1 ? (
              <>
                <Image
                  src={images.image1}
                  alt="uploaded"
                  width={200}
                  height={300}
                  className="w-full h-full object-cover transition-transform duration-150"
                  style={{
                    transform: `scale(${scale.image1}) translate(${position.image1.x}px, ${position.image1.y}px)`,
                    cursor: dragging.image1
                      ? "grabbing"
                      : scale.image1 > 1
                      ? "grab"
                      : "default",
                  }}
                />

                {/* Zoom Controls with Lucide Icons */}
                <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
                  <button
                    type="button"
                    onClick={() => handleZoom("image1", "in")}
                    className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-4 h-4 text-gray-700" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleZoom("image1", "out")}
                    className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-4 h-4 text-gray-700" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => fileInputRef1.current?.click()}
                  className="absolute top-[110px] right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                  title="Edit image"
                >
                  <Pencil className="w-4 h-4 text-gray-700" />
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete("image1", fileInputRef1)}
                  className="absolute top-[110px] right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                  title="Delete image"
                >
                  <Trash className="w-4 h-4 text-red-500" />
                </button>
              </>
            ) : (
              <div
                onClick={() => fileInputRef1.current?.click()}
                className="w-full h-full bg-gray-200 text-gray-600 flex items-center justify-center cursor-pointer border border-dashed border-gray-400"
              >
                Select Image
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              ref={fileInputRef1}
              onChange={(e) => handleImageChange("image1", e)}
              className="hidden"
            />
          </div>

          <div className="my-3 w-[200px] h-[100] relative group overflow-hidden">
            {/* logo */}
            <div
              onMouseDown={(e) => handleMouseDown("image2", e)}
              onMouseMove={(e) => handleMouseMove("image2", e)}
              onMouseUp={() => handleMouseUp("image2")}
              onMouseLeave={() => handleMouseLeave("image2")}
            >
              {images.image2 ? (
                <>
                  <Image
                    src={images.image2}
                    alt="selected"
                    width={200}
                    height={300}
                    className="w-full h-full object-cover rounded transition-transform duration-150"
                    style={{
                      transform: `scale(${scale.image2}) translate(${position.image2.x}px, ${position.image2.y}px)`,
                      cursor: dragging.image2
                        ? "grabbing"
                        : scale.image2 > 1
                        ? "grab"
                        : "default",
                    }}
                  />

                  {/* Zoom Controls */}
                  <div className="absolute bottom-2 right-2 flex gap-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
                    <button
                      type="button"
                      onClick={() => handleZoom("image2", "in")}
                      className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                      title="Zoom In"
                    >
                      <ZoomIn className="w-4 h-4 text-gray-700" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleZoom("image2", "out")}
                      className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                      title="Zoom Out"
                    >
                      <ZoomOut className="w-4 h-4 text-gray-700" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => fileInputRef2.current?.click()}
                    className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                    title="Edit image"
                  >
                    <Pencil className="w-4 h-4 text-gray-700" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete("image2", fileInputRef2)}
                    className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                    title="Delete image"
                  >
                    <Trash className="w-4 h-4 text-red-500" />
                  </button>
                </>
              ) : (
                <div
                  onClick={() => fileInputRef2.current?.click()}
                  className="w-[200px] h-full bg-gray-200  text-gray-600 flex items-center justify-center cursor-pointer border border-dashed border-gray-400"
                >
                  Select Image
                </div>
              )}
            </div>

            <input
              type="file"
              accept="image/*"
              ref={fileInputRef2}
              onChange={(e) => handleImageChange("image2", e)}
              className="hidden"
            />
          </div>
          <div className=" text-white leading-none text-center px-12 w-10/12">
            <div>
              <div className="font-semibold text-[20px] flex gap-3">
                <StyledInput
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className=" text-[28px] h-[30px] bg-transparent text-right w-full focus:outline-none border-none placeholder-gray-300 placeholder:font-[500]"
                  placeholder="Enter full name"
                />
                <StyledInput
                  value={propertyName}
                  onChange={(e) => setPropertyName(e.target.value)}
                  className=" text-[16px] h-[16px] mt-2 font- bg-transparent text-left w-full focus:outline-none border-none placeholder-gray-300 placeholder:font-[200]"
                  placeholder="MACDONALD  Realty"
                />
              </div>
              <div className="font-semibold text-[20px] flex gap-3">
                <StyledInput
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="font-semibold text-[16px] h-[30px] bg-transparent text-right w-full focus:outline-none border-none placeholder-gray-300 placeholder:font-[500]"
                  placeholder="Enter amount"
                />
                <StyledInput
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="font-thin text-[16px] h-[30px] bg-transparent text-left w-full focus:outline-none border-none placeholder-gray-300 placeholder:font-[200]"
                  placeholder="Enter email here"
                />
              </div>
            </div>
            <div className="w-full text-right">
              <StyledInput
                value={mlsNumber}
                onChange={(e) => setMlsNumber(e.target.value)}
                className="font-semibold text-[14px] bg-transparent text-center w-full focus:outline-none border-none placeholder-gray-300 placeholder:font-[500]"
                placeholder="Enter MLS number"
              />
            </div>
          </div>
          <div className=" text-white leading-none text-center px-12">
            <div className="text-start mt-3  font-thin flex">
              <span className="text-[8px]">
                All information deemed reliable but not guaranteed and should be
                independently verified. All properties are subject to prior
                sale, change or withdrawal. Neither listing broker(s) nor BC
                Floor Plans shall be responsible for any typographical errors,
                misinformation, misprints and shall be held totally harmless.
              </span>
              <span className="flex mt-2">
                <House className="w-4 h-4" />
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 8 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.07208 6.90507H1.20908C1.29908 6.90507 1.36508 6.90507 1.41708 6.95207C1.46108 6.99307 1.48508 7.04807 1.48508 7.11207C1.48508 7.22007 1.40508 7.30107 1.28408 7.30107H1.19308L1.47508 7.75507H1.58608L1.35708 7.38907C1.48808 7.37607 1.58608 7.25507 1.58608 7.11207C1.58608 7.01407 1.53908 6.91807 1.46108 6.86707C1.39608 6.81707 1.32508 6.81007 1.23408 6.81007H0.981079V7.75507H1.07208V6.90507Z"
                    fill="white"
                  />
                  <path
                    d="M1.93073 6.81015V7.75415H2.41973V7.66515H2.02373V7.32915H2.41973V7.23415H2.02373V6.90415H2.41973V6.81015H1.93073Z"
                    fill="white"
                  />
                  <path
                    d="M3.04311 6.81015L2.67511 7.75415H2.77411L2.88611 7.45715H3.30711L3.42011 7.75415H3.51911L3.15411 6.81015H3.04311ZM3.09611 6.89915L3.27511 7.37315H2.92011L3.09611 6.89915Z"
                    fill="white"
                  />
                  <path
                    d="M3.7901 6.81015V7.75415H4.2151V7.66515H3.8821V6.81015H3.7901Z"
                    fill="white"
                  />
                  <path
                    d="M4.39758 6.81015V6.90415H4.58758V7.75415H4.67958V6.90415H4.86958V6.81015H4.39758Z"
                    fill="white"
                  />
                  <path
                    d="M5.06702 7.27662C5.06702 7.56062 5.27402 7.77362 5.54502 7.77362C5.68702 7.77362 5.80902 7.71862 5.90602 7.61262C5.99002 7.52262 6.03102 7.41062 6.03102 7.27662C6.03102 7.14462 5.98202 7.02362 5.88502 6.93162C5.79302 6.83962 5.68002 6.79162 5.54802 6.79162C5.41702 6.79162 5.30602 6.83962 5.21402 6.92862C5.11902 7.02362 5.06702 7.14462 5.06702 7.27662ZM5.16202 7.27662C5.16202 7.16162 5.22002 7.04762 5.30702 6.97162C5.37602 6.91262 5.45902 6.88262 5.54502 6.88262C5.76502 6.88262 5.93702 7.06462 5.93702 7.27662C5.93702 7.50762 5.76502 7.68462 5.55402 7.68462C5.33602 7.68462 5.16202 7.51362 5.16202 7.27662Z"
                    fill="white"
                  />
                  <path
                    d="M6.43873 6.90507H6.57373C6.66173 6.90507 6.72973 6.90507 6.77973 6.95207C6.82773 6.99307 6.84873 7.04807 6.84873 7.11207C6.84873 7.22007 6.76873 7.30107 6.64773 7.30107H6.55773L6.83973 7.75507H6.94873L6.71973 7.38907C6.85373 7.37607 6.94873 7.25507 6.94873 7.11207C6.94873 7.01407 6.90173 6.91807 6.82773 6.86707C6.75973 6.81707 6.68873 6.81007 6.60073 6.81007H6.34473V7.75507H6.43873V6.90507Z"
                    fill="white"
                  />
                  <path
                    d="M0.880005 6.474H6.89398V0.460997H0.880005V6.474ZM4.07703 1.183H4.74799C5.36499 1.245 5.81501 1.728 5.80701 2.328C5.80201 2.92 5.35999 3.386 4.74799 3.449H4.07703V1.183ZM3.42798 5.714H1.73199V1.178H3.42798V5.714ZM4.07703 5.724V3.467L6.427 5.724H4.07703Z"
                    fill="white"
                  />
                  <path
                    d="M7.07922 6.6356C7.03422 6.6356 6.99122 6.6546 6.96222 6.6886C6.92922 6.7186 6.91022 6.7646 6.91022 6.8076C6.91022 6.8516 6.92722 6.8956 6.96222 6.9276C6.99122 6.9616 7.03422 6.9776 7.07922 6.9776C7.12522 6.9776 7.16922 6.9616 7.20322 6.9276C7.23322 6.8956 7.25122 6.8546 7.25122 6.8076C7.25122 6.7626 7.23322 6.7186 7.20322 6.6886C7.16922 6.6546 7.12722 6.6356 7.07922 6.6356ZM7.23322 6.8076C7.23322 6.8516 7.21822 6.8856 7.19022 6.9156C7.15922 6.9436 7.11922 6.9586 7.07922 6.9586C7.03922 6.9586 7.00322 6.9436 6.97422 6.9156C6.94422 6.8856 6.92922 6.8466 6.92922 6.8076C6.92922 6.7696 6.94422 6.7286 6.97422 6.6976C7.00322 6.6706 7.03822 6.6546 7.07922 6.6546C7.12122 6.6546 7.15922 6.6706 7.19022 6.7016C7.21622 6.7286 7.23322 6.7656 7.23322 6.8076ZM7.08722 6.7066H7.01222V6.9016H7.04322V6.8156H7.08822L7.13122 6.9016H7.16522L7.11922 6.8106C7.15022 6.8076 7.16722 6.7896 7.16722 6.7626C7.16722 6.7236 7.14122 6.7066 7.08722 6.7066ZM7.07922 6.7256C7.11822 6.7256 7.13822 6.7366 7.13822 6.7646C7.13822 6.7896 7.11822 6.7976 7.07922 6.7976H7.04322V6.7256H7.07922Z"
                    fill="white"
                  />
                </svg>
              </span>
            </div>
            <div className="text-start font-semibold text-[10px] mt-1">
              DESIGNED AND PRINTED BY BC FLOOR PLANS
            </div>
          </div>
        </div>
        <div className="w-1/2 bg-gray-200 relative overflow-hidden flex items-center justify-center group">
          <div className="flex justify-center content-center absolute top-8 left-0 right-0 px-12 z-20">
            <div className="w-full">
              <div className="text-[28px] font-light leading-none mt-0 text-white flex justify-center">
                <span className="text-[16px]">#</span>
                <span className="inline">
                  <StyledInput
                    value={addressCode}
                    onChange={(e) => setAddressCode(e.target.value)}
                    className="font-light text-[28px] h-[30px] w-[150px] leading-none mt-0 bg-transparent text-white text-left focus:outline-none border-none placeholder-gray-300 placeholder:font-[200]"
                    placeholder="0000-0000"
                  />
                </span>
                <span className="text-white flex uppercase">
                  Number
                  <StyledInput
                    value={roadName}
                    onChange={(e) => setRoadName(e.target.value)}
                    className="font-light text-[28px] h-[30px] leading-none mt-0 bg-transparent text-white text-center w-[65px] focus:outline-none border-none placeholder-gray-300 placeholder:font-[200]"
                    placeholder="0"
                  />
                  Road
                </span>
              </div>
              <div className="text-white text-[10px] justify-self-center">
                <StyledInput
                  value={cityLine}
                  onChange={(e) => setCityLine(e.target.value)}
                  className="text-white text-[10px] h-[20px] bg-transparent text-left w-[150px] focus:outline-none border-none placeholder-gray-300 placeholder:font-[200]"
                  placeholder="BRIGHOUSE SOUTH, RICHMOND"
                />
              </div>
              <div className="text-center">
                <StyledInput
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="font-light text-[28px] h-[30px] w-[150px] leading-none mt-0 bg-transparent text-white text-left focus:outline-none border-none placeholder-gray-300 placeholder:font-[200]"
                  placeholder="$000,000"
                />
              </div>
            </div>
          </div>

          <svg
            width="100%"
            height="418"
            viewBox="0 0 632 418"
            fill="none"
            preserveAspectRatio="none"
            className="absolute top-0 right-0 left-0 w-full z-[1]"
          >
            <path
              d="M0.692032 115.581L631.688 101L630.405 418C630.405 418 587.402 78.0195 0.688049 173.546L0.692032 115.581Z"
              fill="#FFFFFF"
              fillOpacity="0.5"
            />

            <mask
              id="mask0_72_1672"
              style={{ maskType: "luminance" }}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="632"
              height="405"
            >
              <path
                d="M0 0L0.799988 146.9C590.8 64.1 631.3 404.8 631.3 404.8V0H0Z"
                fill="white"
              />
            </mask>

            <g mask="url(#mask0_72_1672)">
              <rect
                x="0"
                y="0"
                width="632"
                height="418"
                fill="url(#paint0_linear_72_1672)"
              />
            </g>

            <defs>
              <linearGradient
                id="paint0_linear_72_1672"
                x1="0"
                y1="0"
                x2="1"
                y2="0"
                gradientUnits="objectBoundingBox"
              >
                <stop stopColor="#2AA5B9" />
                <stop offset="0.391667" stopColor="#2AA5B9" />
                <stop offset="0.515476" stopColor="#2AA5B9" />
                <stop offset="0.892857" stopColor="#2AA5B9" />
                <stop offset="1" stopColor="#2AA5B9" />
              </linearGradient>
            </defs>
          </svg>

          <div
            className="w-full h-full justify-center content-center relative transition-all duration-200 group"
            onMouseMove={(e) => handleMouseMove("image3", e)}
            onMouseUp={() => handleMouseUp("image3")}
            onMouseLeave={() => handleMouseLeave("image3")}
          >
            {images.image3 ? (
              <>
                <div
                  className="w-full h-full flex items-center justify-center transition-transform duration-100 cursor-grab active:cursor-grabbing relative group-hover:z-10 group-hover:opacity-50"
                  onMouseDown={(e) => handleMouseDown("image3", e)}
                  style={{
                    transform: `scale(${scale.image3}) translate(${
                      position.image3.x / scale.image3
                    }px, ${position.image3.y / scale.image3}px)`,
                    transition: dragging.image3
                      ? "none"
                      : "transform 0.2s ease-out",
                  }}
                >
                  <Image
                    src={images.image3}
                    alt="uploaded"
                    width={200}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Zoom Controls */}
                <div className="absolute z-[22] bottom-[50px] right-3 flex gap-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
                  <button
                    type="button"
                    onClick={() => handleZoom("image3", "in")}
                    className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-4 h-4 text-gray-700" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleZoom("image3", "out")}
                    className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-4 h-4 text-gray-700" />
                  </button>
                </div>

                {/* Edit/Delete Buttons */}
                <button
                  type="button"
                  onClick={() => fileInputRef3.current?.click()}
                  className="absolute z-[22] top-1/3 right-10 bg-white p-1 rounded-full shadow opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                  title="Edit image"
                >
                  <Pencil className="w-4 h-4 text-gray-700" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete("image3", fileInputRef3)}
                  className="absolute z-[22] top-1/3 right-2 bg-white p-1 rounded-full shadow opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                  title="Delete image"
                >
                  <Trash className="w-4 h-4 text-red-500" />
                </button>
              </>
            ) : (
              <div
                onClick={() => fileInputRef3.current?.click()}
                className="w-full relative z-10 h-[500px] text-gray-600 flex items-center justify-center cursor-pointer border border-dashed border-gray-400"
              >
                Select Image
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef3}
              onChange={(e) => handleImageChange("image3", e)}
              className="hidden"
            />
          </div>

          <svg
            width="100%"
            height="319"
            viewBox="0 0 634 319"
            fill="none"
            preserveAspectRatio="none"
            className="absolute bottom-0 -right-1 left-0 w-full"
          >
            <path
              d="M633.05 280.308L4.3773 293L0.0778809 -2.80029e-06C0.0778809 -2.80029e-06 43.2047 299.058 633.078 215.36L633.05 280.308Z"
              fill="#FFFFFF"
              fillOpacity="0.5"
            />

            <mask
              id="mask0_73_1690"
              style={{ maskType: "luminance" }}
              maskUnits="userSpaceOnUse"
              x="0"
              y="6"
              width="634"
              height="313"
            >
              <path
                d="M0 318.802H633.441V239.402C41.4401 313.502 0.802701 6.00183 0.802701 6.00183L0 318.802Z"
                fill="white"
              />
            </mask>

            <g mask="url(#mask0_73_1690)">
              <path
                d="M633.441 -509.198H-630.832V318.802H633.441V-509.198Z"
                fill="url(#paint0_linear_73_1690)"
              />
            </g>

            <defs>
              <linearGradient
                id="paint0_linear_73_1690"
                x1="633.441"
                y1="308.014"
                x2="0.837279"
                y2="308.014"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#2AA5B9" />
                <stop offset="0.391667" stopColor="#2AA5B9" />
                <stop offset="0.515476" stopColor="#2AA5B9" />
                <stop offset="0.892857" stopColor="#2AA5B9" />
                <stop offset="1" stopColor="#2AA5B9" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute bottom-2 right-0 left-3 z-20">
            <div className="my-3 w-[200px] h-[100] relative overflow-hidden group">
              {/* logo */}
              <div
                onMouseDown={(e) => handleMouseDown("image4", e)}
                onMouseMove={(e) => handleMouseMove("image4", e)}
                onMouseUp={() => handleMouseUp("image4")}
                onMouseLeave={() => handleMouseLeave("image4")}
              >
                {images.image4 ? (
                  <>
                    <Image
                      src={images.image4}
                      alt="selected"
                      width={200}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-150"
                      style={{
                        transform: `scale(${scale.image4}) translate(${position.image4.x}px, ${position.image4.y}px)`,
                        cursor: dragging.image4
                          ? "grabbing"
                          : scale.image4 > 1
                          ? "grab"
                          : "default",
                      }}
                    />

                    {/* Zoom Controls */}
                    <div className="absolute bottom-2 right-2 flex gap-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
                      <button
                        type="button"
                        onClick={() => handleZoom("image4", "in")}
                        className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                        title="Zoom In"
                      >
                        <ZoomIn className="w-4 h-4 text-gray-700" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleZoom("image4", "out")}
                        className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                        title="Zoom Out"
                      >
                        <ZoomOut className="w-4 h-4 text-gray-700" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => fileInputRef4.current?.click()}
                      className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Edit image"
                    >
                      <Pencil className="w-4 h-4 text-gray-700" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete("image4", fileInputRef4)}
                      className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Delete image"
                    >
                      <Trash className="w-4 h-4 text-red-500" />
                    </button>
                  </>
                ) : (
                  <div
                    onClick={() => fileInputRef4.current?.click()}
                    className="w-[200px] h-[100px] bg-gray-200  text-gray-600 flex items-center justify-center cursor-pointer border border-dashed border-gray-400"
                  >
                    Select Image
                  </div>
                )}
              </div>

              <input
                type="file"
                accept="image/*"
                ref={fileInputRef4}
                onChange={(e) => handleImageChange("image4", e)}
                className="hidden"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-stretch  min-h-[990px] relative bg-[#B3B394]">
        <div className="w-1/2 relative ">
          <svg
            width="400px"
            height="100%"
            viewBox="0 0 569 828"
            fill="none"
            preserveAspectRatio="none"
            className="absolute top-0 right-0 bottom-0 w-full h-full"
          >
            <path
              d="M64.9235 -3.07471L42.1565 822.334L568.239 827.848C568.239 827.848 31.2785 771.359 181.536 -3.13971L64.9235 -3.07471Z"
              fill="#FFFFFF"
              fillOpacity="0.5"
            />

            <mask
              id="mask0_77_1804"
              style={{ maskType: "luminance" }}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="558"
              height="828"
            >
              <path
                d="M0.333252 0V828L557.333 827C557.333 827 12.8333 773.9 143.933 0H0.333252Z"
                fill="white"
              />
            </mask>

            <g mask="url(#mask0_77_1804)">
              <path
                d="M1260.33 0V828H0.333249V0H1260.33Z"
                fill="url(#paint0_linear_77_1804)"
              />
            </g>

            <defs>
              <linearGradient
                id="paint0_linear_77_1804"
                x1="22.4077"
                y1="-0.318146"
                x2="22.4077"
                y2="826.954"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#2AA5B9" />
                <stop offset="0.391667" stopColor="#2AA5B9" />
                <stop offset="0.515476" stopColor="#2AA5B9" />
                <stop offset="0.892857" stopColor="#2AA5B9" />
                <stop offset="1" stopColor="#2AA5B9" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="w-1/2 relative ">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 692 828"
            fill="none"
            preserveAspectRatio="none"
            className="absolute top-0 bottom-0 left-0 w-full h-full"
          >
            <path
              d="M607.291 828.48L637.013 -3.89404L0.845947 -1.79901C0.845947 -1.79901 683.097 54.4949 490.964 828.559L607.291 828.48Z"
              fill="#FFFFFF"
              fillOpacity="0.5"
            />

            <mask
              id="mask0_77_1803"
              style={{ maskType: "luminance" }}
              maskUnits="userSpaceOnUse"
              x="40"
              y="0"
              width="652"
              height="828"
            >
              <path
                d="M40.0332 0C168.833 20.2 687.233 144.5 538.533 827L691.333 828V0H40.0332Z"
                fill="white"
              />
            </mask>

            <g mask="url(#mask0_77_1803)">
              <path
                d="M-568.667 828V4.1431e-05H691.333V828H-568.667Z"
                fill="url(#paint0_linear_77_1803)"
              />
            </g>

            <defs>
              <linearGradient
                id="paint0_linear_77_1803"
                x1="661.929"
                y1="826.95"
                x2="661.929"
                y2="-3.59994"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#2AA5B9" />
                <stop offset="0.391667" stopColor="#2AA5B9" />
                <stop offset="0.515476" stopColor="#2AA5B9" />
                <stop offset="0.892857" stopColor="#2AA5B9" />
                <stop offset="1" stopColor="#2AA5B9" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="flex gap-4 z-10 tems-stretch absolute top-0 left-0 right-0 bottom-0 p-[50px]">
          <div className="w-1/2 h-full flex flex-col gap-4">
            <div
              className="w-full h-[445px] bg-white border-[2px] border-white shadow-sm place-self-center relative overflow-hidden flex items-center justify-center group"
              onMouseDown={(e) => handleMouseDown("image5", e)}
              onMouseMove={(e) => handleMouseMove("image5", e)}
              onMouseUp={() => handleMouseUp("image5")}
              onMouseLeave={() => handleMouseLeave("image5")}
            >
              {images.image5 ? (
                <>
                  <Image
                    src={images.image5}
                    alt="uploaded"
                    width={200}
                    height={300}
                    className="w-full h-full object-cover transition-transform duration-150"
                    style={{
                      transform: `scale(${scale.image5}) translate(${position.image5.x}px, ${position.image5.y}px)`,
                      cursor: dragging.image5
                        ? "grabbing"
                        : scale.image5 > 1
                        ? "grab"
                        : "default",
                    }}
                  />

                  {/* Zoom Controls */}
                  <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
                    <button
                      type="button"
                      onClick={() => handleZoom("image5", "in")}
                      className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                      title="Zoom In"
                    >
                      <ZoomIn className="w-4 h-4 text-gray-700" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleZoom("image5", "out")}
                      className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                      title="Zoom Out"
                    >
                      <ZoomOut className="w-4 h-4 text-gray-700" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => fileInputRef5.current?.click()}
                    className="absolute top-5 right-10 z-10 bg-white p-1 rounded-full hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                    title="Edit image"
                  >
                    <Pencil className="w-4 h-4 text-gray-700" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete("image5", fileInputRef5)}
                    className="absolute top-5 right-2 z-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                    title="Delete image"
                  >
                    <Trash className="w-4 h-4 text-red-500" />
                  </button>
                </>
              ) : (
                <div
                  onClick={() => fileInputRef5.current?.click()}
                  className="w-full h-full bg-gray-200 text-gray-600 flex items-center justify-center cursor-pointer border border-dashed border-gray-400"
                >
                  Select Image
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef5}
                onChange={(e) => handleImageChange("image5", e)}
                className="hidden"
              />

              <div className="absolute top-4 place-items-center w-[80%] m-auto place-self-center">
                <div className="text-[#2C2E35] font-bold text-[16px] text-center w-[90%]">
                  ON TOP OF IT ALL! BEAUTIFUL SUB-PENTHOUSE IN THE WELL APPOINTED
                  CENTRO BUILDING.
                </div>
                <div className="font-bold text-[14px] text-[#2C2E35] flex flex-wrap gap-2">
                  <div className="inline">
                    <StyledInput
                      value={bedroom}
                      onChange={(e) => setBedroom(e.target.value)}
                      className="font-semibold text-[13px] bg-transparent text-left w-[20px] h-[20px] focus:outline-none border-none placeholder-gray-300 placeholder:font-[500]"
                      placeholder="0"
                    />
                  </div>
                  BEDROOM |
                  <div className="inline">
                    <StyledInput
                      value={bathroom}
                      onChange={(e) => setBathroom(e.target.value)}
                      className="font-semibold text-[13px] bg-transparent text-left w-[20px] h-[20px]  focus:outline-none border-none placeholder-gray-300 placeholder:font-[500]"
                      placeholder="0"
                    />
                  </div>
                  BATHROOM |
                  <div className="inline">
                    <StyledInput
                      value={sqft}
                      onChange={(e) => setSqft(e.target.value)}
                      className="font-semibold text-[13px] bg-transparent text-left h-[20px] w-[45px] focus:outline-none border-none placeholder-gray-300 placeholder:font-[500]"
                      placeholder="000"
                    />
                  </div>
                  SQ FT |
                  <div className="inline">
                    <StyledInput
                      value={builtYear}
                      onChange={(e) => setBuiltYear(e.target.value)}
                      className="font-semibold text-[13px] bg-transparent text-left h-[30px] w-[45px] focus:outline-none border-none placeholder-gray-300 placeholder:font-[500]"
                      placeholder="0000"
                    />
                  </div>
                  BUILT IN
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <div
                className="w-1/2 h-[200px] border-2 border-[#fff] relative overflow-hidden flex items-center justify-center group"
                onMouseDown={(e) => handleMouseDown("image6", e)}
                onMouseMove={(e) => handleMouseMove("image6", e)}
                onMouseUp={() => handleMouseUp("image6")}
                onMouseLeave={() => handleMouseLeave("image6")}
              >
                {images.image6 ? (
                  <>
                    <Image
                      src={images.image6}
                      alt="uploaded"
                      width={200}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-150"
                      style={{
                        transform: `scale(${scale.image6}) translate(${position.image6.x}px, ${position.image6.y}px)`,
                        cursor: dragging.image6
                          ? "grabbing"
                          : scale.image6 > 1
                          ? "grab"
                          : "default",
                      }}
                    />

                    {/* Zoom Controls */}
                    <div className="absolute bottom-2 right-2 flex gap-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
                      <button
                        type="button"
                        onClick={() => handleZoom("image6", "in")}
                        className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                        title="Zoom In"
                      >
                        <ZoomIn className="w-4 h-4 text-gray-700" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleZoom("image6", "out")}
                        className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                        title="Zoom Out"
                      >
                        <ZoomOut className="w-4 h-4 text-gray-700" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => fileInputRef6.current?.click()}
                      className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Edit image"
                    >
                      <Pencil className="w-4 h-4 text-gray-700" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete("image6", fileInputRef6)}
                      className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Delete image"
                    >
                      <Trash className="w-4 h-4 text-red-500" />
                    </button>
                  </>
                ) : (
                  <div
                    onClick={() => fileInputRef6.current?.click()}
                    className="w-full h-full bg-gray-200 text-gray-600 flex items-center justify-center cursor-pointer border border-dashed border-gray-400"
                  >
                    Select Image
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef6}
                  onChange={(e) => handleImageChange("image6", e)}
                  className="hidden"
                />
              </div>
              <div
                className="w-1/2 h-[200px] border-2 border-[#fff] relative overflow-hidden flex items-center justify-center group"
                onMouseDown={(e) => handleMouseDown("image7", e)}
                onMouseMove={(e) => handleMouseMove("image7", e)}
                onMouseUp={() => handleMouseUp("image7")}
                onMouseLeave={() => handleMouseLeave("image7")}
              >
                {images.image7 ? (
                  <>
                    <Image
                      src={images.image7}
                      alt="uploaded"
                      width={200}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-150"
                      style={{
                        transform: `scale(${scale.image7}) translate(${position.image7.x}px, ${position.image7.y}px)`,
                        cursor: dragging.image7
                          ? "grabbing"
                          : scale.image7 > 1
                          ? "grab"
                          : "default",
                      }}
                    />

                    {/* Zoom Controls */}
                    <div className="absolute bottom-2 right-2 flex gap-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
                      <button
                        type="button"
                        onClick={() => handleZoom("image7", "in")}
                        className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                        title="Zoom In"
                      >
                        <ZoomIn className="w-4 h-4 text-gray-700" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleZoom("image7", "out")}
                        className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                        title="Zoom Out"
                      >
                        <ZoomOut className="w-4 h-4 text-gray-700" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => fileInputRef7.current?.click()}
                      className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Edit image"
                    >
                      <Pencil className="w-4 h-4 text-[#fff]" fill="#ccc" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete("image7", fileInputRef7)}
                      className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Delete image"
                    >
                      <Trash className="w-4 h-4 text-red-500" />
                    </button>
                  </>
                ) : (
                  <div
                    onClick={() => fileInputRef7.current?.click()}
                    className="w-full h-full bg-gray-200 text-gray-600 flex items-center justify-center cursor-pointer border border-dashed border-gray-400"
                  >
                    Select Image
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef7}
                  onChange={(e) => handleImageChange("image7", e)}
                  className="hidden"
                />
              </div>
            </div>

            <div className="flex gap-4 ">
              <div
                className="w-[400px] border-2 border-[#fff] relative overflow-hidden flex items-center justify-center group"
                onMouseDown={(e) => handleMouseDown("image8", e)}
                onMouseMove={(e) => handleMouseMove("image8", e)}
                onMouseUp={() => handleMouseUp("image8")}
                onMouseLeave={() => handleMouseLeave("image8")}
              >
                {images.image8 ? (
                  <>
                    <Image
                      src={images.image8}
                      alt="uploaded"
                      width={200}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-150"
                      style={{
                        transform: `scale(${scale.image8}) translate(${position.image8.x}px, ${position.image8.y}px)`,
                        cursor: dragging.image8
                          ? "grabbing"
                          : scale.image8 > 1
                          ? "grab"
                          : "default",
                      }}
                    />

                    {/* Zoom Controls */}
                    <div className="absolute bottom-2 right-2 flex gap-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
                      <button
                        type="button"
                        onClick={() => handleZoom("image8", "in")}
                        className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                        title="Zoom In"
                      >
                        <ZoomIn className="w-4 h-4 text-gray-700" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleZoom("image8", "out")}
                        className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                        title="Zoom Out"
                      >
                        <ZoomOut className="w-4 h-4 text-gray-700" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => fileInputRef8.current?.click()}
                      className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Edit image"
                    >
                      <Pencil className="w-4 h-4 text-gray-700" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete("image8", fileInputRef8)}
                      className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Delete image"
                    >
                      <Trash className="w-4 h-4 text-red-500" />
                    </button>
                  </>
                ) : (
                  <div
                    onClick={() => fileInputRef8.current?.click()}
                    className="w-full h-full bg-gray-200 text-gray-600 flex items-center justify-center cursor-pointer border border-dashed border-gray-400"
                  >
                    Select Image
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef8}
                  onChange={(e) => handleImageChange("image8", e)}
                  className="hidden"
                />
              </div>
              <div className="w-fit flex flex-col gap-2">
                <div className="font-normal text-[14px] text-[#2C2E35]"></div>
                <StyledInput
                  value={description}
                  rows={8}
                  onChange={(e) => setDescription(e.target.value)}
                  className="font-normal text-[14px] max-h-[300px] w-[280px] bg-transparent text-left focus:outline-none border-none placeholder-gray-300 placeholder:font-[500]"
                  placeholder="On top of it all! Beautiful sub-penthouse in the well
                  appointed CENTRO building. This centrally located 2 bedroom, 2
                  bathroom home boasts incredible, totally unobstructed VIEWS
                  overlooking Brighouse Park & to the South and South
                  Westproviding unhindered privacy. The perfect floorplan with
                  open concept living and cross unit bedrooms. Dark laminate
                  flooring, S/S appliances, Gas range and a large open
                  'den/nook' area perfect for the home office.."
                />
              </div>
            </div>
          </div>
          <div className="w-1/2 h-full flex gap-3">
            <div className="absolute top-[50px] right-[50px] z-10 text-right w-[300px] flex flex-col gap-0 items-end">
              <div className="text-white text-[12px] text-right w-fit">
                BY-LAW RESTRICTIONS:
              </div>
              <StyledInput
                value={byLawRestrictions}
                rows={1}
                onChange={(e) => setByLawRestrictions(e.target.value)}
                className="font-semibold text-[10px] bg-transparent text-white text-right h-[15px]  focus:outline-none border-none placeholder-gray-300 placeholder:font-[500]"
                placeholder="Pets Allowed w/Rest., Rentals Allowed"
              />
              <div className="text-white text-[12px] text-right w-fit">
                MAINTENANCE FEES:
              </div>
              <StyledInput
                value={maintenanceFees}
                rows={1}
                onChange={(e) => setMaintenanceFees(e.target.value)}
                className="font-semibold text-[10px] text-white bg-transparent text-right h-[15px]  focus:outline-none border-none placeholder-gray-300 placeholder:font-[500]"
                placeholder="$000.00"
              />
              <div className="text-white text-[12px] text-right w-fit">
                MAINTENANCE FEES INCLUDE:
              </div>
              <StyledInput
                value={maintenanceFeesInclude}
                rows={2}
                onChange={(e) => setMaintenanceFeesInclude(e.target.value)}
                className="font-semibold text-white text-[10px] bg-transparent  text-right h-auto min-h-[11px]  focus:outline-none border-none placeholder-gray-300 placeholder:font-[500]"
                placeholder="Gardening, Garbage  Pickup, Gas, Hot Water, Management, Recreation Facility, Other, Caretaker"
              />
              <div className="text-white text-[12px] text-right w-fit">
                FEATURES INCLUDED:
              </div>
              <StyledInput
                value={featuresIncluded}
                rows={2}
                onChange={(e) => setFeaturesIncluded(e.target.value)}
                className="font-semibold text-white text-[8px] bg-transparent  text-right h-[15px] min-h-[10px]  focus:outline-none border-none placeholder-gray-300 placeholder:font-[500]"
                placeholder="Clothes"
              />
              <div className="text-white text-[12px] text-right w-fit">
                SITE INFLUENCES:
              </div>
              <StyledInput
                value={siteInfluences}
                rows={1}
                onChange={(e) => setSiteInfluences(e.target.value)}
                className="font-semibold text-white text-[8px] bg-transparent  text-right h-[15px] min-h-[10px]  focus:outline-none border-none placeholder-gray-300 placeholder:font-[500]"
                placeholder="Central Location, Golf Course Nearby"
              />
              <div className="text-white text-[12px] text-right w-fit">
                AMENITIES:
              </div>
              <StyledInput
                value={amenities}
                rows={2}
                onChange={(e) => setAmenities(e.target.value)}
                className="font-semibold text-white text-[8px] bg-transparent  text-right h-[15px] min-h-[10px]  focus:outline-none border-none placeholder-gray-300 placeholder:font-[500]"
                placeholder="Exercise Centre, Garden, In Suite Laundry"
              />
              <div className="text-white text-[12px] text-right w-fit">
                VIEW:
              </div>
              {/* View */}
              <StyledInput
                value={view}
                rows={1}
                onChange={(e) => setView(e.target.value)}
                className="font-semibold text-white text-[8px] bg-transparent  text-right h-[15px] min-h-[10px]  focus:outline-none border-none placeholder-gray-300 placeholder:font-[500]"
                placeholder="Soutn & SW - van island"
              />
            </div>
            <div className="w-1/2">
              <div className="grid grid-cols-1 gap-4">
                <div
                  className="w-full h-[210px] relative border-2 border-[#fff] bg-white shadow-md group overflow-hidden"
                  onMouseDown={(e) => handleMouseDown("image9", e)}
                  onMouseMove={(e) => handleMouseMove("image9", e)}
                  onMouseUp={() => handleMouseUp("image9")}
                  onMouseLeave={() => handleMouseLeave("image9")}
                >
                  {images.image9 ? (
                    <>
                      <Image
                        src={images.image9}
                        alt="uploaded"
                        width={200}
                        height={300}
                        className="w-full h-full object-cover transition-transform duration-150"
                        style={{
                          transform: `scale(${scale.image9}) translate(${position.image9.x}px, ${position.image9.y}px)`,
                          cursor: dragging.image9
                            ? "grabbing"
                            : scale.image9 > 1
                            ? "grab"
                            : "default",
                        }}
                      />

                      {/* Zoom Controls */}
                      <div className="absolute bottom-2 right-2 flex gap-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
                        <button
                          type="button"
                          onClick={() => handleZoom("image9", "in")}
                          className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                          title="Zoom In"
                        >
                          <ZoomIn className="w-4 h-4 text-gray-700" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleZoom("image9", "out")}
                          className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                          title="Zoom Out"
                        >
                          <ZoomOut className="w-4 h-4 text-gray-700" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => fileInputRef9.current?.click()}
                        className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                        title="Edit image"
                      >
                        <Pencil className="w-4 h-4 text-gray-700" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete("image9", fileInputRef9)}
                        className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                        title="Delete image"
                      >
                        <Trash className="w-4 h-4 text-red-500" />
                      </button>
                    </>
                  ) : (
                    <div
                      onClick={() => fileInputRef9.current?.click()}
                      className="w-full h-full bg-gray-200 text-gray-600 flex items-center justify-center cursor-pointer border border-dashed border-gray-400"
                    >
                      Select Image
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef9}
                    onChange={(e) => handleImageChange("image9", e)}
                    className="hidden"
                  />
                </div>
                <div
                  className="w-full h-[210px] relative border-2 border-[#fff] bg-white shadow-md group overflow-hidden"
                  onMouseDown={(e) => handleMouseDown("image10", e)}
                  onMouseMove={(e) => handleMouseMove("image10", e)}
                  onMouseUp={() => handleMouseUp("image10")}
                  onMouseLeave={() => handleMouseLeave("image10")}
                >
                  {images.image10 ? (
                    <>
                      <Image
                        src={images.image10}
                        alt="uploaded"
                        width={200}
                        height={300}
                        className="w-full h-full object-cover transition-transform duration-150"
                        style={{
                          transform: `scale(${scale.image10}) translate(${position.image10.x}px, ${position.image10.y}px)`,
                          cursor: dragging.image10
                            ? "grabbing"
                            : scale.image10 > 1
                            ? "grab"
                            : "default",
                        }}
                      />

                      {/* Zoom Controls */}
                      <div className="absolute bottom-2 right-2 flex gap-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
                        <button
                          type="button"
                          onClick={() => handleZoom("image10", "in")}
                          className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                          title="Zoom In"
                        >
                          <ZoomIn className="w-4 h-4 text-gray-700" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleZoom("image10", "out")}
                          className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                          title="Zoom Out"
                        >
                          <ZoomOut className="w-4 h-4 text-gray-700" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => fileInputRef10.current?.click()}
                        className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                        title="Edit image"
                      >
                        <Pencil className="w-4 h-4 text-gray-700" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete("image10", fileInputRef10)}
                        className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                        title="Delete image"
                      >
                        <Trash className="w-4 h-4 text-red-500" />
                      </button>
                    </>
                  ) : (
                    <div
                      onClick={() => fileInputRef10.current?.click()}
                      className="w-full h-full bg-gray-200 text-gray-600 flex items-center justify-center cursor-pointer border border-dashed border-gray-400"
                    >
                      Select Image
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef10}
                    onChange={(e) => handleImageChange("image10", e)}
                    className="hidden"
                  />
                </div>
                <div
                  className="w-full h-[210px] relative border-2 border-[#fff] bg-white shadow-md group overflow-hidden"
                  onMouseDown={(e) => handleMouseDown("image11", e)}
                  onMouseMove={(e) => handleMouseMove("image11", e)}
                  onMouseUp={() => handleMouseUp("image11")}
                  onMouseLeave={() => handleMouseLeave("image11")}
                >
                  {images.image11 ? (
                    <>
                      <Image
                        src={images.image11}
                        alt="uploaded"
                        width={200}
                        height={300}
                        className="w-full h-full object-cover transition-transform duration-150"
                        style={{
                          transform: `scale(${scale.image11}) translate(${position.image11.x}px, ${position.image11.y}px)`,
                          cursor: dragging.image11
                            ? "grabbing"
                            : scale.image11 > 1
                            ? "grab"
                            : "default",
                        }}
                      />

                      {/* Zoom Controls */}
                      <div className="absolute bottom-2 right-2 flex gap-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
                        <button
                          type="button"
                          onClick={() => handleZoom("image11", "in")}
                          className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                          title="Zoom In"
                        >
                          <ZoomIn className="w-4 h-4 text-gray-700" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleZoom("image11", "out")}
                          className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                          title="Zoom Out"
                        >
                          <ZoomOut className="w-4 h-4 text-gray-700" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => fileInputRef11.current?.click()}
                        className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                        title="Edit image"
                      >
                        <Pencil className="w-4 h-4 text-gray-700" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete("image11", fileInputRef11)}
                        className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                        title="Delete image"
                      >
                        <Trash className="w-4 h-4 text-red-500" />
                      </button>
                    </>
                  ) : (
                    <div
                      onClick={() => fileInputRef11.current?.click()}
                      className="w-full h-full bg-gray-200 text-gray-600 flex items-center justify-center cursor-pointer border border-dashed border-gray-400"
                    >
                      Select Image
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef11}
                    onChange={(e) => handleImageChange("image11", e)}
                    className="hidden"
                  />
                </div>
                <div
                  className="w-full h-[210px] relative border-2 border-[#fff] bg-white shadow-md group overflow-hidden"
                  onMouseDown={(e) => handleMouseDown("image12", e)}
                  onMouseMove={(e) => handleMouseMove("image12", e)}
                  onMouseUp={() => handleMouseUp("image12")}
                  onMouseLeave={() => handleMouseLeave("image12")}
                >
                  {images.image12 ? (
                    <>
                      <Image
                        src={images.image12}
                        alt="uploaded"
                        width={200}
                        height={300}
                        className="w-full h-full object-cover transition-transform duration-150"
                        style={{
                          transform: `scale(${scale.image12}) translate(${position.image12.x}px, ${position.image12.y}px)`,
                          cursor: dragging.image12
                            ? "grabbing"
                            : scale.image12 > 1
                            ? "grab"
                            : "default",
                        }}
                      />

                      {/* Zoom Controls */}
                      <div className="absolute bottom-2 right-2 flex gap-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
                        <button
                          type="button"
                          onClick={() => handleZoom("image12", "in")}
                          className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                          title="Zoom In"
                        >
                          <ZoomIn className="w-4 h-4 text-gray-700" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleZoom("image12", "out")}
                          className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                          title="Zoom Out"
                        >
                          <ZoomOut className="w-4 h-4 text-gray-700" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => fileInputRef12.current?.click()}
                        className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                        title="Edit image"
                      >
                        <Pencil className="w-4 h-4 text-gray-700" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete("image12", fileInputRef12)}
                        className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                        title="Delete image"
                      >
                        <Trash className="w-4 h-4 text-red-500" />
                      </button>
                    </>
                  ) : (
                    <div
                      onClick={() => fileInputRef12.current?.click()}
                      className="w-full h-full bg-gray-200 text-gray-600 flex items-center justify-center cursor-pointer border border-dashed border-gray-400"
                    >
                      Select Image
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef12}
                    onChange={(e) => handleImageChange("image12", e)}
                    className="hidden"
                  />
                </div>
              </div>
            </div>
            <div className="w-1/2 flex flex-col justify-end">
              <div
                className="w-full h-[500px] relative border-2 border-[#fff] bg-white shadow-md group overflow-hidden"
                onMouseDown={(e) => handleMouseDown("image13", e)}
                onMouseMove={(e) => handleMouseMove("image13", e)}
                onMouseUp={() => handleMouseUp("image13")}
                onMouseLeave={() => handleMouseLeave("image13")}
              >
                {images.image13 ? (
                  <>
                    <Image
                      src={images.image13}
                      alt="selected"
                      width={200}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-150"
                      style={{
                        transform: `scale(${scale.image13}) translate(${position.image13.x}px, ${position.image13.y}px)`,
                        cursor: dragging.image13
                          ? "grabbing"
                          : scale.image13 > 1
                          ? "grab"
                          : "default",
                      }}
                    />

                    {/* Zoom Controls */}
                    <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
                      <button
                        type="button"
                        onClick={() => handleZoom("image13", "in")}
                        className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                        title="Zoom In"
                      >
                        <ZoomIn className="w-4 h-4 text-gray-700" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleZoom("image13", "out")}
                        className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                        title="Zoom Out"
                      >
                        <ZoomOut className="w-4 h-4 text-gray-700" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => fileInputRef13.current?.click()}
                      className="absolute top-2 right-10 z-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Edit image"
                    >
                      <Pencil className="w-4 h-4 text-gray-700" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete("image13", fileInputRef13)}
                      className="absolute top-2 right-2 z-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Delete image"
                    >
                      <Trash className="w-4 h-4 text-red-500" />
                    </button>
                  </>
                ) : (
                  <div
                    onClick={() => fileInputRef13.current?.click()}
                    className="w-full h-full bg-gray-200  text-gray-600 flex items-center justify-center cursor-pointer border border-dashed border-gray-400"
                  >
                    Select Image
                  </div>
                )}

                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef13}
                  onChange={(e) => handleImageChange("image13", e)}
                  className="hidden"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BcfpStandard;
