'use client'
import React, { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { GetOne } from '../orders';
import { useParams, useRouter } from 'next/navigation';
import Property from '@/app/dashboard/orders/components/Property';
import Services from '@/app/dashboard/orders/components/Services';
import Schedule from '@/app/dashboard/orders/components/Schedule';
import Contact from '@/app/dashboard/orders/components/Contact';
import Confirmation, { OrderConfirmationHandle } from '@/app/dashboard/orders/components/Confirmation';
import { useOrderContext } from '../context/OrderContext';
const OrderForm = () => {
    const confirmationRef = useRef<OrderConfirmationHandle>(null);
    const router = useRouter();
    type CurrentUser = {
        uuid: string;
        first_name?: string;
        last_name?: string;
        role_id: number;
        primary_email?: string;
        secondary_email?: string;
        notification_email: boolean;
        email_type?: string;
        primary_phone?: string;
        secondary_phone?: string;
        agent: { uuid: string, first_name: string, last_name: string, email: string, created_at: string },
        company_name?: string;
        website?: string;
        avatar: string | null;
        company_logo: string | null;
        company_banner: string | null;
        address?: string;
        city?: string;
        province?: string;
        country?: string;
        permissions?: number[];
        avatar_url?: string;
        company_logo_url?: string;
        company_banner_url?: string;
        // add other fields as needed
    };
    const params = useParams();
    const userId = params?.id as string;
    const tabs = ["property", "services", "schedule", "contact", "order"];
    const [active, setActive] = useState("property");
    const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
    const {
        selectedServices,
        selectedAgentId,
        selectedListingId,
        selectedSlots,
        isSubmitted,
        setIsSubmitted,
        isLoading
    } = useOrderContext();
    const handleDoneClick = () => {
        router.push('/dashboard/orders');
    };
    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            console.log('Token not found.')
            return;
        }

        if (userId) {
            GetOne(token, userId)
                .then(data => setCurrentUser(data.data))
                .catch(err => console.log(err.message));
        } else {
            console.log('User ID is undefined.');
        }
    }, [userId]);

    const handleNext = () => {
        const currentIndex = tabs.indexOf(active);
        const nextIndex = currentIndex + 1;
        if (isValid() && nextIndex < tabs.length) {
            setActive(tabs[nextIndex]);
        }
    };

    const handleBack = () => {
        const currentIndex = tabs.indexOf(active);
        const prevIndex = currentIndex - 1;
        if (prevIndex >= 0) {
            setActive(tabs[prevIndex]);
        }
    };
    const isValid = () => {
        if (active === 'property' && selectedAgentId && selectedListingId) {
            return true
        } else if (active === 'services' && selectedServices.length > 0) {
            return true
        } else if (active === 'schedule') {
            const selectedServiceIds = selectedServices
                .map(s => typeof s === 'string' ? s : s.uuid)
                .filter((id): id is string => typeof id === 'string');
            const scheduledServiceIds = selectedSlots.map(slot => slot.service_id);

            const allScheduled = selectedServiceIds.every(serviceId =>
                scheduledServiceIds.includes(serviceId)
            );

            return allScheduled;
        } else if (active === 'contact') {
            return true;
        } else if (active === 'order') {
            return true;
        }
        return false;
    };

    console.log('active', active);

    return (
        // <OrderProvider>
        <div className='font-alexandria'>
            <div className='w-full h-[80px] bg-[#E4E4E4] font-alexandria  z-10 relative  flex justify-between px-[20px] items-center' style={{ boxShadow: "0px 4px 4px #0000001F" }} >
                <p className='text-[16px] md:text-[24px] font-[400]  text-[#4290E9]'> Orders
                    {currentUser ? ` › ${currentUser.first_name} ${currentUser.last_name}` : ' › Add New Order'}</p>
                <div className='flex gap-2'>
                    {active !== "property" && !isSubmitted && (
                        <Button
                            onClick={handleBack}
                            className='w-[110px] md:w-[143px] h-[35px] md:h-[44px] border-[1px] border-[#4290E9] bg-white text-[#4290E9] hover:bg-[#f0f0f0] text-[14px] md:text-[16px] font-[400] flex gap-[5px] items-center'
                        >
                            Back
                        </Button>
                    )}

                    {active !== "order" ? (
                        <Button
                            onClick={handleNext}
                            disabled={!isValid()}
                            className='w-[110px] md:w-[143px] h-[35px] md:h-[44px] border-[1px] border-[#4290E9] bg-[#4290E9] text-[14px] md:text-[16px] font-[400] text-[#EEEEEE] flex gap-[5px] items-center hover:text-white hover:bg-[#57a4fc]'
                        >
                            Next
                        </Button>
                    ) : isSubmitted ? (
                        <Button
                            onClick={handleDoneClick}
                            className='w-[110px] md:w-[143px] h-[35px] md:h-[44px] border-[1px] border-[#4290E9] bg-[#4290E9] text-white text-[14px] md:text-[16px] font-[400] flex gap-[5px] items-center hover:bg-[#4290E9]'
                        >
                            Done
                        </Button>
                    ) : (
                        <Button
                            disabled={isLoading}
                            onClick={async (e) => {
                                await confirmationRef.current?.handleSubmitOrder(e);
                                setIsSubmitted(true);
                            }}
                            className='w-[110px] md:w-[143px] h-[35px] md:h-[44px] border-[1px] border-[#4290E9] bg-[#4290E9] text-[14px] md:text-[16px] font-[400] text-white flex gap-[5px] items-center hover:bg-[#4290E9]'
                        >
                            Submit
                        </Button>
                    )}
                </div>


            </div>
            <div className='flex justify-center items-center gap-x-2.5 px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] text-[#4290E9] text-[18px] font-[600]' >
                <div className="flex gap-2">
                    <button
                        //onClick={() => setActive("property")}
                        className={`px-4 py-2 rounded-[6px] text-sm font-bold w-[110px] md:w-[180px] h-[35px]
          ${active === "property" ? "bg-[#4290E9] text-white" : "bg-[#E4E4E4] text-[#666666]"}`}
                    >
                        PROPERTY
                    </button>
                    <button
                        //onClick={() => setActive("services")}
                        className={`px-4 py-2 rounded-[6px] text-sm font-bold w-[110px] md:w-[180px] h-[35px]
                ${active === "services" ? "bg-[#4290E9] text-white" : "bg-[#E4E4E4] text-[#666666]"}`}
                    >
                        SERVICES
                    </button>
                    <button
                        //onClick={() => setActive("schedule")}
                        className={`px-4 py-2 rounded-[6px] text-sm font-bold w-[110px] md:w-[180px] h-[35px]
          ${active === "schedule" ? "bg-[#4290E9] text-white" : "bg-[#E4E4E4] text-[#666666]"}`}
                    >
                        SCHEDULE
                    </button>
                    <button
                        //onClick={() => setActive("contact")}
                        className={`px-4 py-2 rounded-[6px] text-sm font-bold w-[110px] md:w-[180px] h-[35px]
          ${active === "contact" ? "bg-[#4290E9] text-white" : "bg-[#E4E4E4] text-[#666666]"}`}
                    >
                        CONTACT
                    </button>
                    <button
                        //onClick={() => setActive("order")}
                        className={`px-4 py-2 rounded-[6px] text-sm font-bold w-[110px] md:w-[230px] h-[35px]
          ${active === "order" ? "bg-[#4290E9] text-white" : "bg-[#E4E4E4] text-[#666666]"}`}
                    >
                        ORDER CONFIRMATION
                    </button>
                </div>

            </div>

            <div>
                {active === "property" && (
                    <div>
                        <Property />
                    </div>
                )}
                {active === "services" && (
                    <div>
                        <Services />
                    </div>
                )}
                {active === "schedule" && (
                    <div>
                        <Schedule />
                    </div>
                )}
                {active === "contact" && (
                    <div>
                        <Contact />
                    </div>
                )}
                {active === "order" && (
                    <div>
                        <Confirmation ref={confirmationRef} />
                    </div>
                )}
            </div>
        </div >
        // </OrderProvider>

    )
}

export default OrderForm