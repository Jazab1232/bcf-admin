import {  Pencil, Trash, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import React, { useRef, useState } from "react";
import { Order } from "../../orders/page";
import "../../../globals.css";
import StyledInput from "./StyledInput";
import ImageSourceModal from "./ImageSourceModal";
import FileManagerGallery from "./fileManagerGallery";
import { BathIcon, Bedrooms, Sqft } from "@/components/Icons";

interface BcfpStandard {
  orderData: Order | null;
}
const BcfpStandard = ({ orderData }: BcfpStandard) => {
  // const [title, setTitle] = useState("");
  // const [subtitle, setSubtitle] = useState("");
  // const [fullName, setFullName] = useState("");
  // const [email, setEmail] = useState("");
  // const [propertyName, setPropertyName] = useState("");
  const [amount, setAmount] = useState("");
  const [strNum, setStrNum] = useState("");
  const [strName, setStrName] = useState("");
  // const [byLawRestrictions, setByLawRestrictions] = useState("");
  // const [maintenanceFees, setMaintenanceFees] = useState("");
  // const [maintenanceFeesInclude, setMaintenanceFeesInclude] = useState("");
  // const [featuresIncluded, setFeaturesIncluded] = useState("");
  // const [siteInfluences, setSiteInfluences] = useState("");
  // const [outdoorArea, setOutdoorArea] = useState("");
  // const [grossTaxes, setGrossTaxes] = useState("");
  // const [amenities, setAmenities] = useState("");
  // const [mlsNumber, setMlsNumber] = useState("");
  // const [view, setView] = useState("");
  const [bedroom, setBedroom] = useState("");
  const [bathroom, setBathroom] = useState("");
  const [sqft, setSqft] = useState("");
  // const [builtYear, setBuiltYear] = useState("");
  // const [description, setDescription] = useState("");
  // const [number, setNumber] = useState("");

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
    image14: null as string | null,
    image15: null as string | null,
    image16: null as string | null,
    image17: null as string | null,
    image18: null as string | null,
  });
  console.log("images", images.image1);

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
    image14: 1,
    image15: 1,
    image16: 1,
    image17: 1,
    image18: 1,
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
    image14: { x: 0, y: 0 },
    image15: { x: 0, y: 0 },
    image16: { x: 0, y: 0 },
    image17: { x: 0, y: 0 },
    image18: { x: 0, y: 0 },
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
    image14: false,
    image15: false,
    image16: false,
    image17: false,
    image18: false,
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
    image14: { x: 0, y: 0 },
    image15: { x: 0, y: 0 },
    image16: { x: 0, y: 0 },
    image17: { x: 0, y: 0 },
    image18: { x: 0, y: 0 },
  });
  const [showImageSourceModal, setShowImageSourceModal] = useState(false);
  const [currentImageSlot, setCurrentImageSlot] = useState<string | null>(null);
  const [showGallery, setShowGallery] = useState(false);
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
  const fileInputRef14 = useRef<HTMLInputElement | null>(null);
  const fileInputRef15 = useRef<HTMLInputElement | null>(null);
  const fileInputRef16 = useRef<HTMLInputElement | null>(null);
  const fileInputRef17 = useRef<HTMLInputElement | null>(null);
  const fileInputRef18 = useRef<HTMLInputElement | null>(null);
  console.log("orderData", orderData);
  console.log("currentImageSlot", currentImageSlot);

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

  const handleImageSourceSelect = (source: "local" | "gallery") => {
    setShowImageSourceModal(false);

    if (source === "local") {
      switch (currentImageSlot) {
        case "image1":
          fileInputRef1.current?.click();
          break;
        case "image2":
          fileInputRef2.current?.click();
          break;
        case "image3":
          fileInputRef3.current?.click();
          break;
        case "image4":
          fileInputRef4.current?.click();
          break;
        case "image5":
          fileInputRef5.current?.click();
          break;
        case "image6":
          fileInputRef6.current?.click();
          break;
        case "image7":
          fileInputRef7.current?.click();
          break;
        case "image8":
          fileInputRef8.current?.click();
          break;
        case "image9":
          fileInputRef9.current?.click();
          break;
        case "image10":
          fileInputRef10.current?.click();
          break;
        case "image11":
          fileInputRef11.current?.click();
          break;
        case "image12":
          fileInputRef12.current?.click();
          break;
        case "image13":
          fileInputRef13.current?.click();
          break;
        case "image14":
          fileInputRef14.current?.click();
          break;
        case "image15":
          fileInputRef15.current?.click();
          break;
        case "image16":
          fileInputRef16.current?.click();
          break;
        case "image17":
          fileInputRef17.current?.click();
          break;
        case "image18":
          fileInputRef18.current?.click();
          break;
        default:
          break;
      }
    } else if (source === "gallery") {
      setShowGallery(true);
    }
  };

  const handleGalleryImageSelect = (imageUrl: string) => {
    if (!currentImageSlot) return;
    console.log("imageUrl", imageUrl);

    switch (currentImageSlot) {
      case "image1":
        setImages((prev) => ({ ...prev, image1: imageUrl }));
        break;
      case "image2":
        setImages((prev) => ({ ...prev, image2: imageUrl }));
        break;
      case "image3":
        setImages((prev) => ({ ...prev, image3: imageUrl }));
        break;
      case "image4":
        setImages((prev) => ({ ...prev, image4: imageUrl }));
        break;
      case "image5":
        setImages((prev) => ({ ...prev, image5: imageUrl }));
        break;
      case "image6":
        setImages((prev) => ({ ...prev, image6: imageUrl }));
        break;
      case "image7":
        setImages((prev) => ({ ...prev, image7: imageUrl }));
        break;
      case "image8":
        setImages((prev) => ({ ...prev, image8: imageUrl }));
        break;
      case "image9":
        setImages((prev) => ({ ...prev, image9: imageUrl }));
        break;
      case "image10":
        setImages((prev) => ({ ...prev, image10: imageUrl }));
        break;
      case "image11":
        setImages((prev) => ({ ...prev, image11: imageUrl }));
        break;
      case "image12":
        setImages((prev) => ({ ...prev, image12: imageUrl }));
        break;
      case "image13":
        setImages((prev) => ({ ...prev, image13: imageUrl }));
        break;
      case "image14":
        setImages((prev) => ({ ...prev, image14: imageUrl }));
        break;
      case "image15":
        setImages((prev) => ({ ...prev, image15: imageUrl }));
        break;
      case "image16":
        setImages((prev) => ({ ...prev, image16: imageUrl }));
        break;
      case "image17":
        setImages((prev) => ({ ...prev, image17: imageUrl }));
        break;
      case "image18":
        setImages((prev) => ({ ...prev, image18: imageUrl }));
        break;
      default:
        break;
    }
    setShowGallery(false);
    setCurrentImageSlot(null);
  };

  const openImageSourceModal = (imageSlot: string) => {
    setCurrentImageSlot(imageSlot);
    setShowImageSourceModal(true);
  };

  return (
    <>
      {showImageSourceModal && (
        <ImageSourceModal
          onClose={() => setShowImageSourceModal(false)}
          onSelectSource={handleImageSourceSelect}
        />
      )}

      {showGallery && (
        <FileManagerGallery
          isOpen={showGallery}
          onClose={() => {
            setShowGallery(false);
            setCurrentImageSlot(null);
          }}
          onImageSelect={handleGalleryImageSelect}
        />
      )}
      <div className="w-full items-center justify-center font-alexandria">
        <div className="flex bg-[#707176]">
          <div className="w-1/2 gap-4 flex flex-col py-[40px] pl-[40px] pr-[10px]">
            <div
              className="h-[400px] w-full group relative overflow-hidden"
              onMouseDown={(e) => handleMouseDown("image1", e)}
              onMouseMove={(e) => handleMouseMove("image1", e)}
              onMouseUp={() => handleMouseUp("image1")}
              onMouseLeave={() => handleMouseLeave("image1")}
            >
              {images.image1 ? (
                <>
                  <Image
                    unoptimized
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
                    onClick={() => openImageSourceModal("image1")}
                    className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                    title="Edit image"
                  >
                    <Pencil className="w-4 h-4 text-gray-700" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete("image1", fileInputRef1)}
                    className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                    title="Delete image"
                  >
                    <Trash className="w-4 h-4 text-red-500" />
                  </button>
                </>
              ) : (
                <div
                  onClick={() => openImageSourceModal("image1")}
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
          
            <div className="grid grid-cols-2 gap-4">
              <div
                className="h-[250px] w-full group relative overflow-hidden"
                onMouseDown={(e) => handleMouseDown("image1", e)}
                onMouseMove={(e) => handleMouseMove("image1", e)}
                onMouseUp={() => handleMouseUp("image1")}
                onMouseLeave={() => handleMouseLeave("image1")}
              >
                {images.image1 ? (
                  <>
                    <Image
                      unoptimized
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
                      onClick={() => openImageSourceModal("image1")}
                      className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Edit image"
                    >
                      <Pencil className="w-4 h-4 text-gray-700" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete("image1", fileInputRef1)}
                      className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Delete image"
                    >
                      <Trash className="w-4 h-4 text-red-500" />
                    </button>
                  </>
                ) : (
                  <div
                    onClick={() => openImageSourceModal("image1")}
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
              <div
                className="h-[250px] w-full group relative overflow-hidden"
                onMouseDown={(e) => handleMouseDown("image1", e)}
                onMouseMove={(e) => handleMouseMove("image1", e)}
                onMouseUp={() => handleMouseUp("image1")}
                onMouseLeave={() => handleMouseLeave("image1")}
              >
                {images.image1 ? (
                  <>
                    <Image
                      unoptimized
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
                      onClick={() => openImageSourceModal("image1")}
                      className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Edit image"
                    >
                      <Pencil className="w-4 h-4 text-gray-700" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete("image1", fileInputRef1)}
                      className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Delete image"
                    >
                      <Trash className="w-4 h-4 text-red-500" />
                    </button>
                  </>
                ) : (
                  <div
                    onClick={() => openImageSourceModal("image1")}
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
              <div
                className="h-[250px] w-full group relative overflow-hidden"
                onMouseDown={(e) => handleMouseDown("image1", e)}
                onMouseMove={(e) => handleMouseMove("image1", e)}
                onMouseUp={() => handleMouseUp("image1")}
                onMouseLeave={() => handleMouseLeave("image1")}
              >
                {images.image1 ? (
                  <>
                    <Image
                      unoptimized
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
                      onClick={() => openImageSourceModal("image1")}
                      className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Edit image"
                    >
                      <Pencil className="w-4 h-4 text-gray-700" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete("image1", fileInputRef1)}
                      className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Delete image"
                    >
                      <Trash className="w-4 h-4 text-red-500" />
                    </button>
                  </>
                ) : (
                  <div
                    onClick={() => openImageSourceModal("image1")}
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
              <div
                className="h-[250px] w-full group relative overflow-hidden"
                onMouseDown={(e) => handleMouseDown("image1", e)}
                onMouseMove={(e) => handleMouseMove("image1", e)}
                onMouseUp={() => handleMouseUp("image1")}
                onMouseLeave={() => handleMouseLeave("image1")}
              >
                {images.image1 ? (
                  <>
                    <Image
                      unoptimized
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
                      onClick={() => openImageSourceModal("image1")}
                      className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Edit image"
                    >
                      <Pencil className="w-4 h-4 text-gray-700" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete("image1", fileInputRef1)}
                      className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Delete image"
                    >
                      <Trash className="w-4 h-4 text-red-500" />
                    </button>
                  </>
                ) : (
                  <div
                    onClick={() => openImageSourceModal("image1")}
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
            </div>
          </div>
          <div className="w-1/2 flex flex-col py-[40px] pr-[40px] pl-[10px] relative group">
            <div className="relative w-full h-full overflow-hidden">
              {/* right-top Triangle */}
              <div
                className="absolute inset-0 group-hover:z-10"
                style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%)" }}
              >
                <div
                  className="h-full w-full group relative overflow-hidden"
                  onMouseDown={(e) => handleMouseDown("image5", e)}
                  onMouseMove={(e) => handleMouseMove("image5", e)}
                  onMouseUp={() => handleMouseUp("image5")}
                  onMouseLeave={() => handleMouseLeave("image5")}
                >
                  {images.image5 ? (
                    <>
                      <Image
                        unoptimized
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

                      <div className="absolute top-[20%] right-3 flex gap-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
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
                        onClick={() => openImageSourceModal("image5")}
                        className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                        title="Edit image"
                      >
                        <Pencil className="w-4 h-4 text-gray-700" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete("image5", fileInputRef5)}
                        className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                        title="Delete image"
                      >
                        <Trash className="w-4 h-4 text-red-500" />
                      </button>
                    </>
                  ) : (
                    <div
                      onClick={() => openImageSourceModal("image5")}
                      className="w-full h-full bg-gray-200 text-gray-600 flex items-start pt-20 justify-center cursor-pointer border border-dashed border-gray-400 hover:bg-gray-300"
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
                </div>
              </div>

              {/* left-bottom Triangle */}
              <div
                className="absolute inset-0 group-hover:z-10"
                style={{ clipPath: "polygon(100% 100%, 0% 100%, 0% 0%)" }}
              >
                <div
                  className="h-full w-full group relative overflow-hidden"
                  onMouseDown={(e) => handleMouseDown("image2", e)}
                  onMouseMove={(e) => handleMouseMove("image2", e)}
                  onMouseUp={() => handleMouseUp("image2")}
                  onMouseLeave={() => handleMouseLeave("image2")}
                >
                  {images.image2 ? (
                    <>
                      <Image
                        unoptimized
                        src={images.image2}
                        alt="uploaded"
                        width={200}
                        height={300}
                        className="w-full h-full object-cover transition-transform duration-150"
                        style={{
                          transform: `scale(${scale.image2}) translate(${position.image2.x}px, ${position.image2.y}px)`,
                          cursor: dragging.image2
                            ? "grabbing"
                            : scale.image2 > 1
                            ? "grab"
                            : "default",
                        }}
                      />

                      <div className="absolute bottom-3 right-[50%] flex gap-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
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
                        onClick={() => openImageSourceModal("image2")}
                        className="absolute top-[17%] left-1 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                        title="Edit image"
                      >
                        <Pencil className="w-4 h-4 text-gray-700" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete("image2", fileInputRef2)}
                        className="absolute top-[20%] left-1 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                        title="Delete image"
                      >
                        <Trash className="w-4 h-4 text-red-500" />
                      </button>
                    </>
                  ) : (
                    <div
                      onClick={() => openImageSourceModal("image2")}
                      className="w-full h-full bg-gray-200 text-gray-600 flex items-end pb-20 justify-center cursor-pointer border border-dashed border-gray-400 hover:bg-gray-300"
                    >
                      Select Image
                    </div>
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef2}
                    onChange={(e) => handleImageChange("image2", e)}
                    className="hidden"
                  />
                </div>
              </div>
            </div>
            <svg viewBox="0 0 621 801" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 left-0 top-0 right-0 w-full h-full pointer-events-none">
                <path opacity={0.529999} d="M275.5 434H8V94.5L275.5 434Z" fill="#AE2621" />
                <path d="M0 0V83.984L564.48 801H621V684L79.76 0H0Z" fill="#152255" />
                <path d="M359 540L419.993 616H621V540H359Z" fill="#A92219" />
                <path d="M274 433L357.018 539.558L621 540V433H274Z" fill="#1D1B3A" />
                <path d="M276.326 434H8V540H359L276.326 434Z" fill="#A92219" />
            </svg>
            <div className="flex flex-col gap-4 justify-between absolute bottom-0 left-0 top-0 right-0 w-auto h-full">
              <div className="h-[50%] w-full flex flex-col justify-between px-[75px] pt-[80px]">
                <div
                    className="h-[90px] w-[160px] relative overflow-hidden group-hover:z-[11] "
                    onMouseDown={(e) => handleMouseDown("image1", e)}
                    onMouseMove={(e) => handleMouseMove("image1", e)}
                    onMouseUp={() => handleMouseUp("image1")}
                    onMouseLeave={() => handleMouseLeave("image1")}
                  >
                    {images.image1 ? (
                      <>
                        <Image
                          unoptimized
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
                          onClick={() => openImageSourceModal("image1")}
                          className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                          title="Edit image"
                        >
                          <Pencil className="w-4 h-4 text-gray-700" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete("image1", fileInputRef1)}
                          className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                          title="Delete image"
                        >
                          <Trash className="w-4 h-4 text-red-500" />
                        </button>
                      </>
                    ) : (
                      <div
                        onClick={() => openImageSourceModal("image1")}
                        className="w-full h-full bg-gray-200 text-gray-600 flex  items-center justify-center cursor-pointer border border-dashed border-gray-400 hover:bg-gray-300"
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
                  <div className="flex flex-col gap-2">
                    <div className="flex text-white content-center h-[40px] relative group-hover:z-[11]">
                      <span className="whitespace-nowrap content-center">#</span>
                      <StyledInput
                        value={strNum}
                        rows={1}
                        onChange={(e) => setStrNum(e.target.value)}
                        className="font-bold text-[40px] bg-transparent h-full text-left content-center w-full focus:outline-none border-none placeholder-white  placeholder:font-[500]"
                        placeholder="906-555"
                      />
                    </div>
                    <div className="flex text-white content-center h-[40px] relative group-hover:z-[11]">
                      <StyledInput
                        value={strName}
                        rows={1}
                        onChange={(e) => setStrName(e.target.value)}
                        className="font-thin text-[40px] bg-transparent h-full text-left content-center w-full focus:outline-none border-none placeholder-white "
                        placeholder="JERVIS STREET"
                      />
                    </div>
                  </div>
              </div>
              <div className="h-[50%] w-full flex flex-col px-[75px] pt-[190px] ">
                <div className="flex flex-col gap-2 w-[170px] align-self-end ml-auto">
                    <div className="flex text-white content-center h-[40px] relative group-hover:z-[11]">
                      <span className="whitespace-nowrap content-center">$</span>
                      <StyledInput
                        value={strNum}
                        rows={1}
                        onChange={(e) => setStrNum(e.target.value)}
                        className="font-bold text-[40px] bg-transparent h-full text-left content-center w-full focus:outline-none border-none placeholder-white  placeholder:font-[500]"
                        placeholder="000,000"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-3 w-[210px] text-[24px]">
                    <div className="flex text-white relative group-hover:z-[11] items-center ">
                      <div className="bg-white rounded-full p-3 mr-3 flex items-center justify-center w-10 h-10">
                        <Bedrooms className="w-4 h-4 text-black" />
                      </div>
                      <StyledInput
                        value={bedroom}
                        onChange={(e) => setBedroom(e.target.value)}
                        className="font-semibold text-[24px] bg-transparent text-left w-[20px] h-[20px] focus:outline-none border-none placeholder-white placeholder:font-[500]"
                        placeholder="0"
                      />
                      BEDROOM
                    </div>
                    <div className="flex text-white relative group-hover:z-[11] items-center ">
                      <div className="bg-white rounded-full p-3 mr-3 flex items-center justify-center w-10 h-10">
                        <BathIcon className="w-4 h-4 text-black " />
                      </div>
                      <StyledInput
                        value={bathroom}
                        onChange={(e) => setBathroom(e.target.value)}
                        className="font-semibold text-[24px] bg-transparent text-left  h-[20px] focus:outline-none border-none placeholder-white placeholder:font-[500]"
                        placeholder="0"
                      />
                      BATHROOM
                    </div>
                    <div className="flex text-white relative group-hover:z-[11] items-center ">
                      <div className="bg-white rounded-full p-3 mr-3 flex items-center justify-center w-10 h-10">
                        <Sqft className="w-4 h-4 text-black text-8" />
                      </div>
                      <div className="w-[72px]">
                      <StyledInput
                        value={sqft}
                        onChange={(e) => setSqft(e.target.value)}
                        className="font-semibold text-[24px] bg-transparent text-left w-full h-[20px] focus:outline-none border-none placeholder-white placeholder:font-[500]"
                        placeholder="0,000"
                      /></div>
                      SQ. FT.
                    </div>
                  </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex bg-[#707176] gap-4">
          <div className="w-1/2 gap-4 flex flex-col py-[40px] pl-[40px] ">
            <div
              className="h-[510px] w-full group relative overflow-hidden"
              onMouseDown={(e) => handleMouseDown("image1", e)}
              onMouseMove={(e) => handleMouseMove("image1", e)}
              onMouseUp={() => handleMouseUp("image1")}
              onMouseLeave={() => handleMouseLeave("image1")}
            >
              {images.image1 ? (
                <>
                  <Image
                    unoptimized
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
                    onClick={() => openImageSourceModal("image1")}
                    className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                    title="Edit image"
                  >
                    <Pencil className="w-4 h-4 text-gray-700" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete("image1", fileInputRef1)}
                    className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                    title="Delete image"
                  >
                    <Trash className="w-4 h-4 text-red-500" />
                  </button>
                </>
              ) : (
                <div
                  onClick={() => openImageSourceModal("image1")}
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
          
            <div className="grid grid-cols-2 gap-4">
              <div
                className="h-[500px] w-full group relative overflow-hidden"
                onMouseDown={(e) => handleMouseDown("image1", e)}
                onMouseMove={(e) => handleMouseMove("image1", e)}
                onMouseUp={() => handleMouseUp("image1")}
                onMouseLeave={() => handleMouseLeave("image1")}
              >
                {images.image1 ? (
                  <>
                    <Image
                      unoptimized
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
                      onClick={() => openImageSourceModal("image1")}
                      className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Edit image"
                    >
                      <Pencil className="w-4 h-4 text-gray-700" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete("image1", fileInputRef1)}
                      className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Delete image"
                    >
                      <Trash className="w-4 h-4 text-red-500" />
                    </button>
                  </>
                ) : (
                  <div
                    onClick={() => openImageSourceModal("image1")}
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
              <div
                className="h-[500px] w-full group relative overflow-hidden"
                onMouseDown={(e) => handleMouseDown("image1", e)}
                onMouseMove={(e) => handleMouseMove("image1", e)}
                onMouseUp={() => handleMouseUp("image1")}
                onMouseLeave={() => handleMouseLeave("image1")}
              >
                {images.image1 ? (
                  <>
                    <Image
                      unoptimized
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
                      onClick={() => openImageSourceModal("image1")}
                      className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Edit image"
                    >
                      <Pencil className="w-4 h-4 text-gray-700" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete("image1", fileInputRef1)}
                      className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      title="Delete image"
                    >
                      <Trash className="w-4 h-4 text-red-500" />
                    </button>
                  </>
                ) : (
                  <div
                    onClick={() => openImageSourceModal("image1")}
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
            </div>

            <div
              className="h-[510px] w-full group relative overflow-hidden"
              onMouseDown={(e) => handleMouseDown("image1", e)}
              onMouseMove={(e) => handleMouseMove("image1", e)}
              onMouseUp={() => handleMouseUp("image1")}
              onMouseLeave={() => handleMouseLeave("image1")}
            >
              {images.image1 ? (
                <>
                  <Image
                    unoptimized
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
                    onClick={() => openImageSourceModal("image1")}
                    className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                    title="Edit image"
                  >
                    <Pencil className="w-4 h-4 text-gray-700" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete("image1", fileInputRef1)}
                    className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                    title="Delete image"
                  >
                    <Trash className="w-4 h-4 text-red-500" />
                  </button>
                </>
              ) : (
                <div
                  onClick={() => openImageSourceModal("image1")}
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
          </div>
          <div className="w-1/2 gap-4 flex flex-col py-[40px] pr-[10px]">
            <div className="bg-white text-black p-4 space-y-2">

              {/* Header */}
              <div className="flex items-center justify-between pb-2">
                <div
                  className="h-[90px] w-[90px] relative overflow-hidden group "
                  onMouseDown={(e) => handleMouseDown("image1", e)}
                  onMouseMove={(e) => handleMouseMove("image1", e)}
                  onMouseUp={() => handleMouseUp("image1")}
                  onMouseLeave={() => handleMouseLeave("image1")}
                >
                  {images.image1 ? (
                    <>
                      <Image
                        unoptimized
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
                        onClick={() => openImageSourceModal("image1")}
                        className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                        title="Edit image"
                      >
                        <Pencil className="w-4 h-4 text-gray-700" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete("image1", fileInputRef1)}
                        className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                        title="Delete image"
                      >
                        <Trash className="w-4 h-4 text-red-500" />
                      </button>
                    </>
                  ) : (
                    <div
                      onClick={() => openImageSourceModal("image1")}
                      className="w-full h-full bg-gray-200 text-gray-600 flex text-center  items-center justify-center cursor-pointer border border-dashed border-gray-400 hover:bg-gray-300"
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
                
                <div className="w-1/2 text-[10px] bg-[#EDF0F0] border-2 border-[#929D9B] text-center">
                  <div>Presented by:</div>
                  <div className="font-bold text-lg">
                    <StyledInput
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      rows={1}
                      className=" h-full bg-transparent font-bold text-black placeholder:text-black placeholder:font-bold text-center w-full focus:outline-none border-none "
                      placeholder="Joe Chan"
                    />
                  </div>
                  <div>
                    <StyledInput
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      rows={1}
                      className=" h-full bg-transparent text-[10px] font-thin text-black placeholder:text-black placeholder:font-thin text-center w-full focus:outline-none border-none "
                      placeholder="Sutton Group - 1st West Realty"
                    />
                  </div>
                  <div className="flex gap-1 justify-center w-fit content-center place-self-center">Phone: 
                    <StyledInput
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      rows={1}
                      className=" h-full bg-transparent text-[10px] font-thin text-black placeholder:text-black placeholder:font-thin text-left w-full focus:outline-none border-none "
                      placeholder="778-668-1668"
                    />
                  </div>
                  <div className="flex gap-1 justify-center w-fit content-center place-self-center"> 
                    <StyledInput
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      rows={1}
                      className=" h-full bg-transparent text-[10px] font-thin text-black placeholder:text-black placeholder:font-thin text-center w-full focus:outline-none border-none "
                      placeholder="joechan@sutton.com"
                    />
                  </div>
                </div>

                <div
                  className="h-[90px] w-[160px] relative overflow-hidden group "
                  onMouseDown={(e) => handleMouseDown("image1", e)}
                  onMouseMove={(e) => handleMouseMove("image1", e)}
                  onMouseUp={() => handleMouseUp("image1")}
                  onMouseLeave={() => handleMouseLeave("image1")}
                >
                  {images.image1 ? (
                    <>
                      <Image
                        unoptimized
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
                        onClick={() => openImageSourceModal("image1")}
                        className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                        title="Edit image"
                      >
                        <Pencil className="w-4 h-4 text-gray-700" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete("image1", fileInputRef1)}
                        className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                        title="Delete image"
                      >
                        <Trash className="w-4 h-4 text-red-500" />
                      </button>
                    </>
                  ) : (
                    <div
                      onClick={() => openImageSourceModal("image1")}
                      className="w-full h-full bg-gray-200 text-gray-600 flex  items-center justify-center cursor-pointer border border-dashed border-gray-400 hover:bg-gray-300"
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
              </div>
              <div>
                {/* Status + MLS */}
                <div className="flex justify-between bg-[#EDF0F0] border border-[#929D9B] p-2 ">
                  <div className="flex flex-col text-left">
                    <div className="text-red-500 font-bold">Active</div>
                    <div className="flex gap-1  w-fit content-center "> 
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent text-[12px] font-bold placeholder:font-bold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                        placeholder="R2236953"
                      />
                    </div>
                    <div className="flex gap-1  w-fit content-center font-normal "> Board:
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent text-[12px] font-normal placeholder:font-normal text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                        placeholder="V"
                      />
                    </div>
                    <div className="flex gap-1  w-fit content-center font-normal"> 
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent text-[12px] font-normal placeholder:font-normal text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                        placeholder="Apartment/Condo"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col text-center items-center">
                    <div className="flex gap-1  w-[200px] content-center "> 
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent text-[12px] font-bold placeholder:font-bold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                        placeholder="906 555 JERVIS STREET"
                      />
                    </div>
                    <div className="flex gap-1  w-fit content-center "> 
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent text-[12px] font-normal placeholder:font-normal text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                        placeholder="Vancouver West"
                      />
                    </div>
                    <div className="flex gap-1  w-fit content-center "> 
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent text-[12px] font-normal placeholder:font-normal text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                        placeholder="Coal Harbour"
                      />
                    </div>
                    <div className="flex gap-1  w-fit content-center "> 
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent text-[12px] font-normal placeholder:font-normal text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                        placeholder="V6E 4N1"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col text-right">
                    <div className="flex gap-1  w-fit content-center "> 
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent text-[12px] font-normal placeholder:font-normal text-black placeholder:text-black text-right w-full focus:outline-none border-none "
                        placeholder="Residential Attached"
                      />
                    </div>
                    <div className="flex gap-1 text-[12px]  w-fit content-center font-normal "> 
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent text-[12px] font-bold placeholder:font-bold text-black placeholder:text-black text-right w-full focus:outline-none border-none "
                        placeholder="$799,000 "
                      />(LP)
                    </div>
                    <div className="flex gap-1  w-fit content-center "> 
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent text-[12px] font-normal placeholder:font-normal text-black placeholder:text-black text-right w-full focus:outline-none border-none "
                        placeholder="(SP)"
                      />
                    </div>
                  </div>
                </div>


                {/* Image and Sold / Lot Info */}
                <div className="flex gap-2 border border-[#929D9B] ">
                  <div className="w-[30%]">
                    <div
                        className="h-[250px] w-full relative overflow-hidden group "
                        onMouseDown={(e) => handleMouseDown("image1", e)}
                        onMouseMove={(e) => handleMouseMove("image1", e)}
                        onMouseUp={() => handleMouseUp("image1")}
                        onMouseLeave={() => handleMouseLeave("image1")}
                      >
                        {images.image1 ? (
                          <>
                            <Image
                              unoptimized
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
                              onClick={() => openImageSourceModal("image1")}
                              className="absolute top-2 right-10 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                              title="Edit image"
                            >
                              <Pencil className="w-4 h-4 text-gray-700" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDelete("image1", fileInputRef1)}
                              className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                              title="Delete image"
                            >
                              <Trash className="w-4 h-4 text-red-500" />
                            </button>
                          </>
                        ) : (
                          <div
                            onClick={() => openImageSourceModal("image1")}
                            className="w-full h-full bg-gray-200 text-gray-600 flex text-center  items-center justify-center cursor-pointer border border-dashed border-gray-400 hover:bg-gray-300"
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
                  </div>
                  <div className="w-[70%]">
                    <div className=" flex justify-between">
                      <div className="text-[10px]">
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Sold Date:</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-normal placeholder:font-normal text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder=""
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Meas. Type:</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-normal placeholder:font-normal text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder=""
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Depth / Size (ft.):</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-normal placeholder:font-normal text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder=""
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Lot Area (sq.ft.): </span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-normal placeholder:font-normal text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="0.00"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Flood Plain:</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-normal placeholder:font-normal text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder=""
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Council Apprv?:</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-normal placeholder:font-normal text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder=""
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Exposure:</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-normal placeholder:font-normal text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder=""
                          />
                        </div>
                      </div>
                      <div className="text-[10px]">
                        <div className="flex content-center h-[20px]" >    
                          <span className="whitespace-nowrap">Frontage (feet):</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder=""
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Frontage (metres):</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder=""
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Depth / Size (ft.):</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder=""
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Bedrooms: </span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="1"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Bathrooms: </span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="1"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Full Baths: </span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="1"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Half Baths: </span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="0"
                          />
                        </div> 
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Maint. Fee: $</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="380.76"
                          />
                        </div> 
                      </div>
                      <div className="text-[10px]">
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Original Price: $</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="799,000"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Depth</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder=""
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Age: </span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="21"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Zoning: </span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="CD-1"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Gross Taxes: $</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="1,381.81"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">For Tax Year: </span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="2017"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Tax Inc. Utilities?: </span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="No"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">P.I.D.: </span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="023-225-629"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Tour:</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder=""
                          />
                        </div>
                      </div>
                    </div>
                    <div className="text-[10px]">
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">If new, GST/HST inc?: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Mgmt. Co&apos;s Name: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="FirstService Residentia"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Mgmt. Co&apos;s Phone: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="604-683-8900"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">View: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Yes: Coal Harbour & Burrard Inlet"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Complex / Subdiv: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Harbourside Park"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Services Connected: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Electricity, Sanitary Sewer, Water"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                

                {/* Property Details */}
                <div className="flex ">
                  <div className="w-1/2 flex  border border-[#929D9B] text-[10px] p-1">
                    <div className="">
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Style of Home: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Corner Unit"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Construction: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Concrete"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Exterior: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Glass, Metal, Mixed"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Foundation: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Concrete Perimeter"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Rain Screen: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Renovations: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Water Supply:</span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="City/Municipal"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Fireplace Fuel: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Fuel/Heating: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Baseboard, Electric"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Outdoor Area: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Balcony(s)"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Type of Roof: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Other"
                        />
                      </div>
                    </div>
                    <div className="">
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Reno. Year: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">R.I. Plumbing: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">R.I. Fireplaces: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap"># of Fireplaces: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="0"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="w-1/2 flex flex-col border border-[#929D9B] text-[10px] p-1">
                    <div className="flex gap-4">
                      <div className="">
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Total Parking: </span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="1"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Covered Parking:</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="1"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Parking: </span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="Garage; Underground"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Dist. to Public Transit:</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="1 Block"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Units in Development:</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder=""
                          />
                        </div>
                      </div>
                      <div className="">
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Parking Access:</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="Side"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Locker:</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="Y"
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Dist. to School Bus:</span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder=""
                          />
                        </div>
                        <div className="flex content-center h-[20px]">  
                          <span className="whitespace-nowrap">Total Units in Strata: </span>
                          <StyledInput
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            rows={1}
                            className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                            placeholder="382"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="">
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Title to Land:</span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Freehold Strata"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Property Disc.:</span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="No"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Fixtures Leased: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Fixtures Rmvd: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Baseboard, Electric"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Floor Finish: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Hardwood, Laminate, Mixed"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* --- */}
                <div className="border border-[#929D9B] text-[10px] p-1">
                  <div className="flex content-center h-[20px]">  
                    <span className="whitespace-nowrap">Maint Fee Inc:</span>
                    <StyledInput
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      rows={1}
                      className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                      placeholder="Caretaker, Gardening, Hot Water, Management, Recreation Facility"
                    />
                  </div>
                  <div className="flex content-center ">  
                    <span className="whitespace-nowrap">Legal:</span>
                    <StyledInput
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      rows={2}
                      className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                      placeholder="PL LMS2064 LT 253 DL 185 LD 36. GROUP 1, UNDIV 620/249910 SHARE IN COM PROP THEREIN TOGETHER WITH AN INTEREST IN THE
                      COMMON PROPERTY IN PROPORTION TO THE UNIT ENTITLEMENT OF THE STRATA LOT AS SHOWN ON FORM 1 OR V, AS APPROPRIATE."
                    />
                  </div>
                  <div className="flex content-center h-[20px]">  
                    <span className="whitespace-nowrap">Amenities:</span>
                    <StyledInput
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      rows={1}
                      className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                      placeholder="Elevator, Exercise Centre, In Suite Laundry, Pool; Indoor, Storage, Swirlpool/Hot Tub"
                    />
                  </div>
                  <div className="flex content-center h-[20px]">  
                    <span className="whitespace-nowrap">Site Influences:</span>
                    <StyledInput
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      rows={1}
                      className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                      placeholder="Central Location, Recreation Nearby, Shopping Nearby, Waterfront Property"
                    />
                  </div>
                  <div className="flex content-center h-[20px]">  
                    <span className="whitespace-nowrap">Features:</span>
                    <StyledInput
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      rows={1}
                      className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                      placeholder="ClthWsh/Dryr/Frdg/Stve/DW, Drapes/Window Coverings, Smoke Alarm, Sprinkler - Fire"
                    />
                  </div>
                </div>
                
                {/* -- */}
                <div className="flex ">
                  <div className="w-1/3 flex gap-4 border border-[#929D9B] text-[10px] p-1">
                    <div className="">
                      <div className="underline">Floor</div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Main"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Main"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Main"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Main"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Main"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Main"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Main"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                    </div>
                    <div className="">
                      <div className="underline">Type</div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Living Room"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Kitchen"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Dining Room"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Bedroom"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Den"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Storage"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Foyer"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                    </div>
                    <div className="">
                      <div className="underline">Dimensions</div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="9'11 x 9'2"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="9'2 x 7'4"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="9'11 x 8'4"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="11'4 x 10'8"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="6'6 x 4'8"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="7'6 x 4'8"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="7'2 x 4'7"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="w-1/3 flex gap-4 border border-[#929D9B] text-[10px] p-1">
                    <div className="">
                      <div className="underline">Floor</div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                    </div>
                    <div className="">
                      <div className="underline">Type</div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                    </div>
                    <div className="">
                      <div className="underline">Dimensions</div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="w-1/3 flex gap-4 border border-[#929D9B] text-[10px] p-1">
                    <div className="">
                      <div className="underline">Floor</div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                    </div>
                    <div className="">
                      <div className="underline">Type</div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                    </div>
                    <div className="">
                      <div className="underline">Dimensions</div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="x"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                

                {/* ---ffff */}
                <div className="flex ">
                  <div className="flex flex-col w-[25%] border border-[#929D9B] text-[10px] p-1">
                    <div className="flex content-center h-[20px]">  
                      <span className="whitespace-nowrap">Finished Floor (Main): </span>
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-right w-full focus:outline-none border-none "
                        placeholder="640"
                      />
                    </div>
                    <div className="flex content-center h-[20px]">  
                      <span className="whitespace-nowrap">Finished Floor (Above): </span>
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-right w-full focus:outline-none border-none "
                        placeholder="0"
                      />
                    </div>
                    <div className="flex content-center h-[20px]">  
                      <span className="whitespace-nowrap">Finished Floor (Below): </span>
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-right w-full focus:outline-none border-none "
                        placeholder="0"
                      />
                    </div>
                    <div className="flex content-center h-[20px]">  
                      <span className="whitespace-nowrap">Finished Floor (Basement): </span>
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent border-b border-dotted border-gray-400 border-x-0 border-t-0 rounded-none  text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-right w-full focus:outline-none "
                        placeholder=""
                      />
                    </div>
                    <div className="flex content-center h-[20px]">  
                      <span className="whitespace-nowrap">Finished Floor (Total): </span>
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-right w-full focus:outline-none border-none "
                        placeholder="640"
                      /> sqft
                    </div>
                    <div className="flex content-center h-[20px]">  
                      <span className="whitespace-nowrap">Unfinished Floor: </span>
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent border-b border-dotted border-gray-400 border-x-0 border-t-0 rounded-none  text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-right w-full focus:outline-none "
                        placeholder="0"
                      />
                    </div>
                    <div className="flex content-center h-[20px]">  
                      <span className="whitespace-nowrap">Grand Total: </span>
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-right w-full focus:outline-none border-none "
                        placeholder="640"
                      /> sqft
                    </div>
                  </div>
                  <div className="flex flex-col w-[35%] border border-[#929D9B] text-[10px] p-1">
                    <div className="flex">
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap"># of Rooms: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="7"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap"># of Kitchens: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="1"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap"># of Levels: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="1"
                        />
                      </div>
                    </div>
                    <div className="" >
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Crawl/Bsmt. Height: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="7"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Restricted Age: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="7"
                        />
                      </div>
                    </div>
                    <div className="flex">
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap"># of Pets: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="7"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Cats: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="1"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Dogs: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="1"
                        />
                      </div>
                    </div>
                    <div className="" >
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap"># or % of Rentals Allowed: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center ">  
                        <span className="whitespace-nowrap">Bylaw Restric: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={2}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Pets Allowed w/Rest., Rentals Allwd w/Restrctns"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Basement: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="None"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex w-[25%] gap-1 border border-[#929D9B] text-[10px] p-1">
                    <div className="">
                      <div className="underline whitespace-nowrap">Bath</div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="1"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="2"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="3"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="4"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="5"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="6"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="7"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="8"
                        />
                      </div>
                    </div>
                    <div className="">
                      <div className="underline whitespace-nowrap">Type</div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder="Main"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                    </div>
                    <div className="">
                      <div className="underline whitespace-nowrap"># of Pieces</div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="4"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                    </div>
                    <div className="">
                      <div className="underline whitespace-nowrap">Ensuite?</div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder="No"
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex w-[15%] border border-[#929D9B] text-[10px] p-1">
                    <div className="">
                      <div className="underline whitespace-nowrap text-center">Outbuildings</div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Barn: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Workshop/Shed: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Pool: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Garage Sz: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                      <div className="flex content-center h-[20px]">  
                        <span className="whitespace-nowrap">Door Height: </span>
                        <StyledInput
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          rows={1}
                          className=" h-full bg-transparent text-[10px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-center w-full focus:outline-none border-none "
                          placeholder=""
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* -- */}
                <div className=" ">
                  <div className="flex border border-[#929D9B] text-[10px] p-1">
                    <div className="flex content-center h-[20px]">  
                      <span className="whitespace-nowrap">Listing Broker(s): </span>
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={1}
                        className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-right w-full focus:outline-none border-none "
                        placeholder="Sutton Group - 1st West Realty"
                      />
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className=" ">
                  <div className="flex border border-[#929D9B] text-[10px] p-1">
                    <div className="flex content-center w-full">  
                      <StyledInput
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        rows={6}
                        className=" h-full bg-transparent text-[12px] font-semibold placeholder:font-semibold text-black placeholder:text-black text-left w-full focus:outline-none border-none "
                        placeholder="View! View! View! Ocean view Coal Harbour 1 Bedroom + Den/Office Condo with gorgeous water view of Burrard Inlet. Great layout with
                        Floor-to-ceiling Windows in living room. Spacious bedroom with separate area for home office. Bright kitchen with windows. 1 underground parking &
                        1 storage locker. Very convenient location with just a few steps to the Seawall, Stanley Park, Robson St. This Harbourside Park condo complex is
                        Architecturally Stunning designed by Arthur Erickson with full amenities including indoor pool, exercise centre, swirlpool/ hot tub. Don't miss the
                        great opportunity to own this nice Condo at an affordable price! Won't last long! Come and visit the Open House on November 25th & 26th (Sat &
                        Sunday) 2-4pm."
                      />
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
        
      </div>
    </>
  );
};

export default BcfpStandard;
