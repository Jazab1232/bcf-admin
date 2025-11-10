"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import React, { useEffect, useState } from "react";
import { BackArrow } from "@/components/Icons";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { GetOneOrder } from "../../orders/orders";
import Service from "./2DFloor";
import { Order, Slot } from "../../orders/page";
import { GetServices } from "../../services/services";
import { Services } from "../../services/page";
import FileTab1 from "./HDRStill";
import FileTab2 from "./3DFloor";
import TourTabs from "./TourTabs";
import Video from "./Video";
import CreateFeatureSheet from "./CreateFeatureSheet";
import { useAppContext } from "@/app/context/AppContext";
import { Button } from "@/components/ui/button";
import { useFileManagerContext } from "../FileManagerContext ";
import { toast } from "sonner";
import InvoicePaymentDialog from "./invoicePaymentDialog";
import {
  GetFilesData,
  UpdateFilesData,
  UploadFilesData,
} from "../file-manager";
type Service = {
  uuid: string;
  name: string;
};
type OrerServices = {
  service: Service;
};
const FileManager = () => {
  const router = useRouter();
  const [services, setServices] = React.useState([]);
  const [servicesData, setServicesData] = React.useState<Services[]>([]);
  const [activeTab, setActiveTab] = useState<string>("");
  const [orderData, setOrderData] = React.useState<Order | null>(null);
  const { userType } = useAppContext();
  const {
    selectedFiles,
    selectedVideoFiles,
    links,
    floorFiles,
    droppedMarkers,
    delay,
    transition,
    selectedAudioTrack,
    filesData,
    setFilesData,
    setTransition,
    setSelectedAudioTrack,
    setDelay,
  } = useFileManagerContext();

  const params = useParams();
  const orderId = params?.id as string;
  const [showInvoiceDialog, setShowInvoiceDialog] = useState(false);
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const serviceIdFromURL = searchParams.get("serviceId");
  const fullUrl = `/dashboard${pathname.replace("/dashboard", "")}${
    searchParams.toString() ? `?${searchParams.toString()}` : ""
  }`;

  useEffect(() => {
    const sessionId = searchParams.get("session_id");
    if (!sessionId) return; // no payment session to process

    const processStripePayment = async () => {
      toast.info("Processing your payment, please wait...");

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/stripe/session?session_id=${sessionId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
            },
          }
        );
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || result.error || "Payment processing failed"
          );
        }

        toast.success("Payment processed successfully! ");

        // remove session_id from URL
        const params = new URLSearchParams(searchParams.toString());
        params.delete("session_id");
        router.replace(`?${params.toString()}`);
      } catch (error) {
        console.error("Stripe session error:", error);
        toast.error(
          error instanceof Error
            ? error.message || "Unable to verify payment session."
            : "Unable to verify payment session."
        );
      }
    };

    processStripePayment();
  }, [searchParams, router]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
    const currentVendorUUID = userInfo?.uuid;
    const userType = localStorage.getItem("userType");

    if (!token) {
      console.log("Token not found.");
      return;
    }

    GetOneOrder(token, orderId || "")
      .then((data) => {
        const order = data.data;
        setOrderData(order);

        let filteredServices = order.services;

        if (userType === "vendor") {
          const vendorServiceIds = order.slots
            ?.filter((slot: Slot) => slot.vendor?.uuid === currentVendorUUID)
            .map((slot: Slot) => slot.service_id);

          const uniqueVendorServiceIds = Array.from(new Set(vendorServiceIds));
          filteredServices = order.services?.filter(
            (srv: { service_id: number }) =>
              uniqueVendorServiceIds.includes(srv.service_id)
          );
        }

        setServices(filteredServices);

        if (!serviceIdFromURL) {
          if (activeTab === "tour" || activeTab === "CreateFeatureSheet")
            return;
          setActiveTab(filteredServices?.[0]?.service?.uuid || "");
        }
      })
      .catch((err) => console.log(err.message));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId]);

  useEffect(() => {
    if (serviceIdFromURL) {
      if (activeTab === "tour" || activeTab === "CreateFeatureSheet") return;
      setActiveTab(serviceIdFromURL);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serviceIdFromURL]);
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      console.log("Token not found.");
      return;
    }

    GetServices(token)
      .then((data) => {
        setServicesData(data.data);
      })
      .catch((err) => console.log(err.message));
  }, [orderId]);
  const renderContent = () => {
    if (activeTab === "tour") {
      return <TourTabs orderData={orderData} />;
    }

    if (activeTab === "CreateFeatureSheet") {
      return <CreateFeatureSheet orderData={orderData} />;
    }
    const currentService = servicesData?.find((srv) => srv.uuid === activeTab);

    console.log("currentService", currentService);
    console.log("currentService", currentService);

    const category = currentService?.category?.name;

    switch (category) {
      case "Video":
        return (
          <div>
            <Video currentService={currentService} orderData={orderData} />
          </div>
        );
      case "Floor Plan":
        return (
          <Service orderData={orderData} currentService={currentService} />
        );
      case "HDR Photos":
        return (
          <FileTab1 currentService={currentService} orderData={orderData} />
        );
      case "3d rendering":
        return (
          <FileTab2 currentService={currentService} orderData={orderData} />
        );
      case "drone":
        return (
          <FileTab1 currentService={currentService} orderData={orderData} />
        );
      case "Staging":
        return (
          <FileTab2 currentService={currentService} orderData={orderData} />
        );
      case "Standard Photos":
        return (
          <FileTab1 currentService={currentService} orderData={orderData} />
        );
      case "Twilight Photos":
        return (
          <FileTab1 currentService={currentService} orderData={orderData} />
        );
      case "3D Tour":
        return (
          <FileTab2 currentService={currentService} orderData={orderData} />
        );
      default:
        return (
          <div className="flex justify-center font-alexandria mt-20">
            <p>Default Component</p>
          </div>
        );
    }
  };

  // Add this function to get the current active service with pricing info
  const getCurrentService = () => {
    const serviceFromData = servicesData?.find((srv) => srv.uuid === activeTab);
    const serviceFromOrder = orderData?.services?.find(
      (srv: OrerServices) => srv.service?.uuid === activeTab
    );
    console.log("serviceFromOrder", serviceFromOrder);
    console.log("Services from order what is inside", serviceFromOrder);
    // If no service found at all, return null
    if (!serviceFromData && !serviceFromOrder) {
      return null;
    }

    // Let the payment dialog handle the "no price" case
    return {
      name: serviceFromData?.name,
      amount: Number(
        serviceFromOrder?.amount !== undefined ? serviceFromOrder?.amount : 0
      ),
      uuid: serviceFromOrder?.uuid,
    };
  };
  interface CurrentServiceType {
    name: string | undefined;
    amount: number | undefined;
    uuid: string | undefined;
  }
  // Use this in your component
  const currentService: CurrentServiceType | null = getCurrentService();
  console.log("currentService services type to be decided", currentService);

  //  async function handleUpload() {
  //     const token = localStorage.getItem("token");
  //     if (!token) return;

  //     try {
  //         // await
  //          UploadOrderFiles(
  //             token,
  //             orderData?.uuid || "",
  //             [...selectedFiles, ...floorFiles, ...selectedVideoFiles]
  //         );

  //         // await
  //          UploadOrderLinks(
  //             token,
  //             orderData?.uuid || "",
  //             links
  //         );

  //         // await
  //         UploadSnapshots(
  //             token,
  //             orderData?.uuid || "",
  //             droppedMarkers
  //         );

  //         // await
  //         UploadPreviewSettings(
  //             token,
  //             orderData?.uuid || "",
  //             delay,
  //             transition,
  //             selectedAudioTrack || 'none'
  //         );

  //         toast.success("All changes saved successfully!");
  //     } catch (error) {
  //         toast.error(error instanceof Error ? error.message : "An error occurred while saving changes.");
  //     }
  // }

  useEffect(() => {
    async function fetchFilesData() {
      const token = localStorage.getItem("token");
      if (!token || !orderData) {
        console.log("Token not found.");
        return;
      }
      try {
        const filesData = await GetFilesData(token, orderData?.uuid || "");
        if (filesData.data[0]) {
          setFilesData(filesData.data[0]);
          setInterval(
            filesData.data[0].slide_show &&
              (filesData.data[0].slide_show.slide_delay || 3000)
          );
          setSelectedAudioTrack(
            filesData.data[0].slide_show &&
              (filesData.data[0].slide_show.background_audio || "none")
          );
          setTransition(
            filesData.data[0].slide_show &&
              (filesData.data[0].slide_show.transitions || "fade-in")
          );
          setDelay(
            filesData.data[0].slide_show &&
              (filesData.data[0].slide_show.slide_delay || 3000)
          );
        }
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "An error occurred while getting changes."
        );
      }
    }
    fetchFilesData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderData]);

  console.log("filesData", filesData);

  async function handleUpload() {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      console.log("update working", filesData);

      if (filesData) {
        await UpdateFilesData(
          token,
          filesData?.uuid || "",
          [...selectedFiles, ...floorFiles, ...selectedVideoFiles],
          links,
          droppedMarkers,
          delay,
          transition,
          selectedAudioTrack || "none"
        );
      } else {
        console.log("upload working", filesData);
        await UploadFilesData(
          token,
          orderData?.uuid || "",
          [...selectedFiles, ...floorFiles, ...selectedVideoFiles],
          links,
          droppedMarkers,
          delay,
          transition,
          selectedAudioTrack || "none"
        );
      }

      toast.success("All changes saved successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "An error occurred while saving changes."
      );
    }
  }

  console.log("droppedMarkers", droppedMarkers);
  return (
    <div>
      <div className="w-full h-[80px] bg-[#E4E4E4] font-alexandria pr-5 z-10 relative  flex justify-between items-center">
        {/* Invoice Payment Dialog - Move this outside the header div */}
        <InvoicePaymentDialog
          open={showInvoiceDialog}
          onClose={() => setShowInvoiceDialog(false)}
          orderData={orderData}
          currentService={currentService} // Pass the actual service object
          activeTab={activeTab}
          userType={userType}
          url={fullUrl}
        />
        <div className="flex items-center gap-x-4">
          <div
            className={`flex items-center p-4 gap-x-2.5 ${userType}-bg h-full w-[240px]`}
          >
            <Avatar className="h-8 w-8">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-[14px] font-normal text-white font-alexandria leading-4">
                BC Floor Plans
              </p>
              <p className="text-[14px] font-normal text-white font-alexandria leading-4">
                Media Company Owner
              </p>
              <p className="text-[12px] font-normal text-white font-alexandria leading-4">
                Taylor Tayburn
              </p>
            </div>
          </div>
          <p
            className={`text-[16px] md:text-[24px] font-[400]  ${userType}-text`}
          >
            File Manager › Order #{orderData?.id || ""}
          </p>
        </div>
        <div className="flex items-center gap-x-2.5">
          <Button
            onClick={handleUpload}
            className={`w-[110px] rounded-[6px] md:w-[143px] h-[35px] md:h-[44px]  border-[1px] ${userType}-border bg-[#EEEEEE] text-[14px] md:text-[16px] font-[400] ${userType}-text flex gap-[5px] justify-center items-center hover:text-[#fff] hover-${userType}-bg ${userType}-button`}
          >
            Save Changes
          </Button>
          <Button
            onClick={() => setShowInvoiceDialog(true)} // Add this onClick handler
            className={`w-[110px] rounded-[6px] md:w-[143px] h-[35px] md:h-[44px]  border-[1px] ${userType}-border bg-[#EEEEEE] text-[14px] md:text-[16px] font-[400] ${userType}-text flex gap-[5px] justify-center items-center hover:text-[#fff] hover-${userType}-bg ${userType}-button`}
          >
            Invoice
          </Button>

          {/* <Link
            href={""}
            className="w-[110px] md:w-[143px] h-[35px] md:h-[44px]  justify-center rounded-[6px] border-[1px] border-[#4290E9] bg-[#4290E9] text-[14px] md:text-[16px] font-[400] text-[#EEEEEE] flex gap-[5px] items-center hover:text-[#fff] hover:bg-[#4290E9]"
          >
            Submit
          </Link> */}
        </div>
        {/* Invoice Payment Dialog */}
      </div>
      <div className="w-full h-[90px] bg-[#E4E4E4] font-alexandria pr-5 z-10 flex items-center border-b border-[#BBBBBB]">
        <div className="px-[26px]">
          <div
            className={`min-h-[32px] w-[115px] flex items-center cursor-pointer rounded-[24px] ${userType}-bg`}
            onClick={() => router.push(`/dashboard/orders/${orderData?.uuid}`)}
          >
            <div className="flex items-center px-[14px] py-[4px] gap-x-[10px]">
              <BackArrow />
              <p className="text-[16px] font-semibold text-white font-alexandria">
                BACK
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center w-full">
          <div className="flex items-center gap-x-6">
            {services?.map((service: OrerServices) => {
              const isActive = service.service.uuid === activeTab;
              return (
                <div
                  key={service.service.uuid}
                  onClick={() => {
                    setActiveTab(service.service.uuid);
                    const params = new URLSearchParams(searchParams.toString());
                    params.set("serviceId", service.service.uuid);
                    router.replace(`?${params.toString()}`);
                  }}
                  className={`h-[60px] cursor-pointer flex items-center justify-center font-medium text-[9px] w-[95px] border px-1 text-center rounded-[4px] transition-all duration-200 ${
                    isActive
                      ? `${userType}-bg text-white ${userType}-border`
                      : `bg-[#F2F2F2] ${userType}-text ${userType}-border`
                  }`}
                >
                  {service.service.name}
                </div>
              );
            })}

            <div
              key="tour"
              onClick={() => {
                setActiveTab("tour");
                const params = new URLSearchParams(searchParams.toString());
                params.delete("serviceId"); // remove serviceId param
                router.replace(`?${params.toString()}`);
              }}
              className={`h-[60px] cursor-pointer flex items-center justify-center font-medium text-[9px] w-[95px] border px-1 text-center rounded-[4px] transition-all duration-200 ${
                activeTab === "tour"
                  ? `${userType}-bg text-white ${userType}-border`
                  : `bg-[#F2F2F2] ${userType}-text  ${userType}-border`
              }`}
            >
              Tour
            </div>
            <div
              key="CreateFeatureSheet"
              onClick={() => {
                setActiveTab("CreateFeatureSheet");
                const params = new URLSearchParams(searchParams.toString());
                params.delete("serviceId"); // remove serviceId param
                router.replace(`?${params.toString()}`);
              }}
              className={`h-[60px] cursor-pointer flex items-center justify-center font-medium text-[9px] w-[95px] border px-1 text-center rounded-[4px] transition-all duration-200 ${
                activeTab === "CreateFeatureSheet"
                  ? `${userType}-bg text-white ${userType}-border`
                  : `bg-[#F2F2F2] ${userType}-text  ${userType}-border`
              }`}
            >
              Create Feature Sheet
            </div>
          </div>
        </div>
      </div>
      <div>{renderContent()}</div>
    </div>
  );
};

export default FileManager;
