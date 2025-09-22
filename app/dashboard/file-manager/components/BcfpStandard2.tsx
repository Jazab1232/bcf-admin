import { Bathrooms, Bedrooms, Parking, } from "@/components/Icons";
import { House } from "lucide-react";
import Image from "next/image";
import React from "react";
import { Order } from "../../orders/page";
import '../../../globals.css';

interface BcfpStandard {
  orderData: Order | null;
}
const BcfpStandard = ({  }: BcfpStandard) => {
  // const { formData } = useFileManagerContext();

  // const iconMap: Record<string, JSX.Element> = {
  //   eye: <Eye className="text-[#4290E9] w-8 h-8 md:w-11 md:h-11" />,
  //   wrench: <Wrench className="text-[#4290E9] w-8 h-8 md:w-11 md:h-11" />,
  //   circlecheckbig: <CircleCheckBig className="text-[#4290E9] w-8 h-8 md:w-11 md:h-11" />,
  //   file: <File className="text-[#4290E9] w-8 h-8 md:w-11 md:h-11" />,
  // };
  // const defaultIcon = <Eye className="text-[#4290E9] w-8 h-8 md:w-11 md:h-11" />;
  
  return (
    <div className="w-full items-center justify-center">
      <div className="relative">
        <div className="bg-[#9A1F2F] h-auto md:h-[100px] justify-center w-full flex flex-col md:flex-row items-center px-5 py-5 md:py-0">
          <div>
            <Image
              src={"/remaxlog.png"}
              alt="featured"
              width={200}
              height={300}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="flex">
          <div className="w-1/2">
            <Image
              src={"/featuresheetimage1.png"}
              alt="featured"
              width={200}
              height={300}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-1/2 relative">
            <Image
              src={"/featuresheetimage1.png"}
              alt="featured"
              width={200}
              height={300}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 w-full flex items-center justify-center bg-[#ffffff47]">
              <div className="grid grid-cols-3 gap-5 gap-y-3 md:gap-y-4 justify-items-center text-[#2E353D] py-3">
                {[
                  { icon: <Bedrooms className="w-4 h-4 md:w-5 md:h-5" />, value: "4", label: "Bedrooms" },
                  { icon: <Bathrooms className="w-4 h-4 md:w-5 md:h-5" />, value: "2", label: "Bathrooms" },
                  { icon: <Parking className="w-4 h-4 md:w-5 md:h-5" />, value: "3", label: "Parking" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 md:gap-3">
                      <div className="flex justify-center items-center bg-[#FFFEFE] p-4 rounded-full">{item.icon}</div>
                      <div className="text-[19px] text-white ">{item.value} <span>{item.label}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <hr className="border-0 bg-[#a05067] h-3 m-0"/>
        <div className="bg-[#851A2F] h-[200px] justify-center w-full flex md:flex-row items-center py-5 md:py-0">
          <div className="flex gap-5 w-1/2 px-14">
            <div className="w-full h-full">
            <Image
              src={"/featuresheetimage1.png"}
              alt="featured"
              width={500}
              height={500}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full h-full">
            <Image
              src={"/featuresheetimage1.png"}
              alt="featured"
              width={500}
              height={500}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full h-full">
            <Image
              src={"/featuresheetimage1.png"}
              alt="featured"
              width={500}
              height={500}
              className="w-full h-full object-cover"
            />
          </div>
          </div>
          <div className="w-1/2 text-white leading-none text-center">
            <div className="font-semibold text-[48px] ">0000 EDINBURGH STREET</div>
            <div className="font-normal text-[24px] ">CONNAUGHT HEIGHTS, NEW WESTMINSTER</div>
          </div>
        </div>
        <hr className="border-0 bg-[#fff] h-3 m-0"/>
        <div className="bg-[#601730] h-[150px] justify-center w-full flex md:flex-row items-center py-2 md:py-0">
          <div className="w-1/2 text-white leading-none text-center px-12">
            <div className="font-semibold text-[20px] ">FIRSTNAME LASTNAME &nbsp; <span className="font-thin">RE/MAX City Realty</span></div>
            <div className="font-thin text-[20px] ">604.000.0000 &nbsp;<span><a href="mailto:FIRST@LAST.COM"> FIRST@LAST.COM</a></span></div>
            <div className="text-center mt-3  font-thin flex">
              <span className="text-[8px]">All information deemed reliable but not guaranteed and should be independently verified. All properties are subject to prior sale, change or withdrawal. Neither listing broker(s) nor BC Floorplans
              shall be responsible for any typographical errors, misinformation, misprints and shall be held totally harmless. </span>
              <span className="flex">
                <House className="w-4 h-4" />
                <svg width="16" height="16" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.07208 6.90507H1.20908C1.29908 6.90507 1.36508 6.90507 1.41708 6.95207C1.46108 6.99307 1.48508 7.04807 1.48508 7.11207C1.48508 7.22007 1.40508 7.30107 1.28408 7.30107H1.19308L1.47508 7.75507H1.58608L1.35708 7.38907C1.48808 7.37607 1.58608 7.25507 1.58608 7.11207C1.58608 7.01407 1.53908 6.91807 1.46108 6.86707C1.39608 6.81707 1.32508 6.81007 1.23408 6.81007H0.981079V7.75507H1.07208V6.90507Z" fill="white"/>
                  <path d="M1.93073 6.81015V7.75415H2.41973V7.66515H2.02373V7.32915H2.41973V7.23415H2.02373V6.90415H2.41973V6.81015H1.93073Z" fill="white"/>
                  <path d="M3.04311 6.81015L2.67511 7.75415H2.77411L2.88611 7.45715H3.30711L3.42011 7.75415H3.51911L3.15411 6.81015H3.04311ZM3.09611 6.89915L3.27511 7.37315H2.92011L3.09611 6.89915Z" fill="white"/>
                  <path d="M3.7901 6.81015V7.75415H4.2151V7.66515H3.8821V6.81015H3.7901Z" fill="white"/>
                  <path d="M4.39758 6.81015V6.90415H4.58758V7.75415H4.67958V6.90415H4.86958V6.81015H4.39758Z" fill="white"/>
                  <path d="M5.06702 7.27662C5.06702 7.56062 5.27402 7.77362 5.54502 7.77362C5.68702 7.77362 5.80902 7.71862 5.90602 7.61262C5.99002 7.52262 6.03102 7.41062 6.03102 7.27662C6.03102 7.14462 5.98202 7.02362 5.88502 6.93162C5.79302 6.83962 5.68002 6.79162 5.54802 6.79162C5.41702 6.79162 5.30602 6.83962 5.21402 6.92862C5.11902 7.02362 5.06702 7.14462 5.06702 7.27662ZM5.16202 7.27662C5.16202 7.16162 5.22002 7.04762 5.30702 6.97162C5.37602 6.91262 5.45902 6.88262 5.54502 6.88262C5.76502 6.88262 5.93702 7.06462 5.93702 7.27662C5.93702 7.50762 5.76502 7.68462 5.55402 7.68462C5.33602 7.68462 5.16202 7.51362 5.16202 7.27662Z" fill="white"/>
                  <path d="M6.43873 6.90507H6.57373C6.66173 6.90507 6.72973 6.90507 6.77973 6.95207C6.82773 6.99307 6.84873 7.04807 6.84873 7.11207C6.84873 7.22007 6.76873 7.30107 6.64773 7.30107H6.55773L6.83973 7.75507H6.94873L6.71973 7.38907C6.85373 7.37607 6.94873 7.25507 6.94873 7.11207C6.94873 7.01407 6.90173 6.91807 6.82773 6.86707C6.75973 6.81707 6.68873 6.81007 6.60073 6.81007H6.34473V7.75507H6.43873V6.90507Z" fill="white"/>
                  <path d="M0.880005 6.474H6.89398V0.460997H0.880005V6.474ZM4.07703 1.183H4.74799C5.36499 1.245 5.81501 1.728 5.80701 2.328C5.80201 2.92 5.35999 3.386 4.74799 3.449H4.07703V1.183ZM3.42798 5.714H1.73199V1.178H3.42798V5.714ZM4.07703 5.724V3.467L6.427 5.724H4.07703Z" fill="white"/>
                  <path d="M7.07922 6.6356C7.03422 6.6356 6.99122 6.6546 6.96222 6.6886C6.92922 6.7186 6.91022 6.7646 6.91022 6.8076C6.91022 6.8516 6.92722 6.8956 6.96222 6.9276C6.99122 6.9616 7.03422 6.9776 7.07922 6.9776C7.12522 6.9776 7.16922 6.9616 7.20322 6.9276C7.23322 6.8956 7.25122 6.8546 7.25122 6.8076C7.25122 6.7626 7.23322 6.7186 7.20322 6.6886C7.16922 6.6546 7.12722 6.6356 7.07922 6.6356ZM7.23322 6.8076C7.23322 6.8516 7.21822 6.8856 7.19022 6.9156C7.15922 6.9436 7.11922 6.9586 7.07922 6.9586C7.03922 6.9586 7.00322 6.9436 6.97422 6.9156C6.94422 6.8856 6.92922 6.8466 6.92922 6.8076C6.92922 6.7696 6.94422 6.7286 6.97422 6.6976C7.00322 6.6706 7.03822 6.6546 7.07922 6.6546C7.12122 6.6546 7.15922 6.6706 7.19022 6.7016C7.21622 6.7286 7.23322 6.7656 7.23322 6.8076ZM7.08722 6.7066H7.01222V6.9016H7.04322V6.8156H7.08822L7.13122 6.9016H7.16522L7.11922 6.8106C7.15022 6.8076 7.16722 6.7896 7.16722 6.7626C7.16722 6.7236 7.14122 6.7066 7.08722 6.7066ZM7.07922 6.7256C7.11822 6.7256 7.13822 6.7366 7.13822 6.7646C7.13822 6.7896 7.11822 6.7976 7.07922 6.7976H7.04322V6.7256H7.07922Z" fill="white"/>
                </svg>
              </span>
            </div>
          </div>
          <div className="flex gap-5 w-1/2 px-14">
          </div>
          
        </div>
        <div className="absolute bottom-0 left-0 w-[340px] h-[362px] bg-[#ffffff] opacity-[.2]"></div>
        <div className="absolute bottom-0 right-0 w-[180px] h-[200px] bg-[#ffffff] "></div>
      </div>
    
      <div className="relative">
        <div className="bg-[#9A1F2F] justify-center w-full flex gap-7 items-center px-7 py-5">
          <div className="flex w-1/2">
            <Image
              src={"/featuresheetimage1.png"}
              alt="featured"
              width={200}
              height={300}
              className="w-full h-full object-cover"
            />
          </div> 
          <div className="w-1/2">
            <div className="grid grid-cols-2 gap-2">
              <Image
                src="/featuresheetimage1.png"
                alt="featured"
                width={200}
                height={300}
                className="w-full h-full object-cover"
              />
              <Image
                src="/featuresheetimage1.png"
                alt="featured"
                width={200}
                height={300}
                className="w-full h-full object-cover"
              />
              <Image
                src="/featuresheetimage1.png"
                alt="featured"
                width={200}
                height={300}
                className="w-full h-full object-cover"
              />
              <Image
                src="/featuresheetimage1.png"
                alt="featured"
                width={200}
                height={300}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
        <hr className="border-0 bg-[#fff] h-3 m-0"/>
        <div className="bg-[#601730]  w-full flex gap-7  px-7 py-5">
          <div className="flex flex-col gap-3 w-1/2 text-white">
            <div className="text-white font-thin leading-none text-left">
              A fine example of Royal City character built by Hustler Thomas. This 1892 Victorian home
              stands out on the street with a sweeping steep gabled cedar shake roof sheltering
              the wrap-around veranda. Step inside onto newly refinished hardwood floors that flow
              throughout living room & front room office. New granite counters surround the 1950 O’Keefe
              & Merritt gas stove as a centerpiece, splitting a magnificent Southeast view from the kitchen
              & dining area toward Mt. Baker. A private main floor deck steps out from the kitchen. The
              glorious unobstructed view is further taken advantage of from the top floor master bedroom
              & sundeck. An ideal location for the hot tub perched on the deck to take in twilight summer
              evenings & snowy winter nights. The top floor bathroom maintains heritage components
              of the home & a skylight to pour in natural light. The front bedroom looks out to a beautiful
              mature Maple. The legal downstairs suite has a single bedroom plus storage & separate
              entrance off its living room & kitchen.
            </div>
            <div className="flex">
              <div className="w-1/2 text-left">
                <div className="font-bold text-[14px]">SITE INFLUENCES:</div>
                <div className="font-thin text-[11px] leading-none">Central Location, Private Setting, Recreation Nearby, Shopping Nearby</div>
              </div>
              <div className="w-1/2 text-right">
                <div className="font-bold text-[14px]">GROSS TAXES:</div>
                <div className="font-thin text-[11px] leading-none">$3,215.78</div>
              </div>
            </div>
            <div className="flex">
              <div className="w-1/2 text-left">
                <div className="font-bold text-[14px]">FEATURES INCLUDED:</div>
                <div className="font-thin text-[11px] leading-none">Clothes Washer, Dryer, Fridge, Stove, Dishwasher, Drapes/Window Coverings</div>
              </div>
              <div className="w-1/2 text-right">
                <div className="font-bold text-[14px]">OUTDOOR AREAS:</div>
                <div className="font-thin text-[11px] leading-none">Patio(s), Deck(s)</div>
              </div>
            </div>
            <div className="flex">
              <div className="w-1/2 text-left"> </div>
              <div className="w-1/2 text-right">
                <div className="font-bold text-[14px]">MLS #R000000</div>
              </div>
            </div>
          </div> 
          <div className="flex w-1/2">
            <Image
              src={"/featuresheetimage1.png"}
              alt="featured"
              width={200}
              height={300}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-[340px] h-[362px] bg-[#ffffff] opacity-[.2]"></div>
      </div>
    </div>
  );
};

export default BcfpStandard;