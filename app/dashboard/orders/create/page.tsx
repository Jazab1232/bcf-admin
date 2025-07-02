'use client'
import React, { useEffect, useState } from 'react'
// import Image from 'next/image'
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
// import { Input } from '@/components/ui/input'
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { GetOne } from '../orders';
import { useParams } from 'next/navigation';
import Property from '@/app/dashboard/orders/components/Property';
import Services from '@/app/dashboard/orders/components/Services';
import Schedule from '@/app/dashboard/orders/components/Schedule';
import Contact from '@/app/dashboard/orders/components/Contact';
import Confirmation from '@/app/dashboard/orders/components/Confirmation';
import { useOrderContext } from '../context/OrderContext';
// import { Switch } from '@/components/ui/switch'
// import { Country, State } from 'country-state-city';
//import ToggleButtons from '@/components/ui/toogle'
// import { toast } from 'sonner'
// import { Label } from '@/components/ui/label'
// import { useParams, useRouter } from 'next/navigation'
//import { Plus, X } from 'lucide-react'
//import PaymentDialog from '@/components/PaymentDialog'
// import CloseDialog from '@/components/CloseDialog'
// import ChangePasswordDialog from '@/components/ChangePasswordDialog'
// import { Create, Edit, GetOne, GetPermissions, GetRole, SubAccountPayload } from '../subaccounts'
// import { SaveModal } from '@/components/SaveModal'
// import { Get } from '../../agents/agents'
// import DynamicMap from '@/components/DYnamicMap'
// interface PaymentCard {
//     uuid: string;
//     type: 'visa' | 'mastercard' | 'amex';
//     last_four: string;
//     cardholder_name: string;
//     is_primary?: boolean;
//     expiry_date: string;
// }
const OrderForm = () => {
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
    } = useOrderContext();
    // type Agent = { uuid: string; first_name: string; last_name: string; email: string; created_at: string };
    // const [agent, setAgent] = useState<Agent[]>([]);
    // const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
    // const [connectedAgent, setConnectedAgent] = useState("");
    // const [active, setActive] = useState("property");
    // const [openSaveDialog, setOpenSaveDialog] = useState(false);
    // const tabs = ["property", "services", "schedule", "contact", "order"];
    // const [openCloseDialog, setOpenCloseDialog] = useState(false);
    // const [firstName, setFirstName] = useState("");
    // const [lastName, setLastName] = useState("");
    // const [role, setRole] = useState("");
    // const [email, setEmail] = useState("");
    // const [secondaryEmail, setSecondaryEmail] = useState("");
    // const [notificationEmail, setNotificationEmail] = useState(true);
    // const [emailType, setEmailType] = useState("");
    // const [primaryPhone, setPrimaryPhone] = useState("");
    // const [secondaryPhone, setSecondaryPhone] = useState("");
    // const [companyName, setCompanyName] = useState("");
    // const [companyWebsite, setCompanyWebsite] = useState("");
    // const [countries, setCountries] = useState<{ name: string, isoCode: string }[]>([]);
    // const [states, setStates] = useState<{ name: string, isoCode: string }[]>([]);
    // const [address, setAddress] = useState("");
    // const [city, setCity] = useState("");
    // const [province, setProvince] = useState("");
    // const [country, setCountry] = useState("CA");
    // const [password, setPassword] = useState("");
    // const [selectedPermissions, setSelectedPermissions] = useState<number[]>([]);
    // const CompanyLogofileInputRef = useRef(null)
    // const AvatarfileInputRef = useRef(null)
    // const CompanyBannerfileInputRef = useRef(null)
    // type Permission = { id: string; name: string };
    // const [permissions, setPermissions] = useState<Permission[]>([])
    // const [avatarFile, setAvatarFile] = useState<File | null>(null);
    // const [companyLogoFile, setCompanyLogoFile] = useState<File | null>(null);
    // const [companyBannerFile, setCompanyBannerFile] = useState<File | null>(null);
    // const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
    // const [pendingAction, setPendingAction] = useState<(() => void) | null>(null)
    // //const [cards, setCards] = useState<PaymentCard[]>([]);
    // const handleReset = () => {
    //     setPassword("");
    // };
    // const router = useRouter();
    // console.log('emailType', emailType);
    // console.log('current user', currentUser);
    // const params = useParams();
    // const userId = params?.id as string;




    // const handleSubmit = async (e: React.FormEvent) => {
    //     e.preventDefault();
    //     setIsLoading(true)
    //     setOpenSaveDialog(true)
    //     try {
    //         const token = localStorage.getItem('token') || '';

    //         let formattedWebsite = companyWebsite?.trim();
    //         if (formattedWebsite && !/^https?:\/\//i.test(formattedWebsite)) {
    //             formattedWebsite = 'https://' + formattedWebsite;
    //         }

    //         const payload: SubAccountPayload = {
    //             first_name: firstName,
    //             last_name: lastName,
    //             primary_email: email,
    //             agent_id: connectedAgent,
    //             secondary_email: secondaryEmail || undefined,
    //             primary_phone: primaryPhone || undefined,
    //             notification_email: notificationEmail ? 1 : 0 || undefined,
    //             email_type: emailType || undefined,
    //             secondary_phone: secondaryPhone || undefined,
    //             company_name: companyName || undefined,
    //             website: formattedWebsite || undefined,
    //             address: address || undefined,
    //             city: city || undefined,
    //             province: province || undefined,
    //             country: country || undefined,
    //             password: password || undefined,
    //             avatar: avatarFile || undefined,
    //             company_logo: companyLogoFile || undefined,
    //             company_banner: companyBannerFile || undefined,
    //             role_id: role ? Number(role) : undefined,
    //             permissions: selectedPermissions || [],
    //         };

    //         if (userId) {
    //             // Add _method: 'PUT' to payload for method override
    //             const updatedPayload = { ...payload, _method: 'PUT' };
    //             await Edit(userId, updatedPayload, token);
    //             toast.success('Sub-Account updated successfully');
    //             router.push('/dashboard/sub-accounts');
    //             setIsLoading(false)
    //         } else {
    //             await Create(payload, token);
    //             toast.success('Sub-Account created successfully');
    //             router.push('/dashboard/sub-accounts');
    //             setIsLoading(false)
    //         }

    //     } catch (error) {
    //         console.log('Raw error:', error);

    //         setFieldErrors({});
    //         const apiError = error as { message?: string; errors?: Record<string, string[]> };

    //         if (apiError.errors && typeof apiError.errors === 'object') {
    //             const normalizedErrors: Record<string, string[]> = {};

    //             Object.entries(apiError.errors).forEach(([key, messages]) => {
    //                 const normalizedKey = key.split('.')[0];
    //                 if (!normalizedErrors[normalizedKey]) {
    //                     normalizedErrors[normalizedKey] = [];
    //                 }
    //                 normalizedErrors[normalizedKey].push(...messages);
    //             });

    //             setFieldErrors(normalizedErrors);

    //             const firstError = Object.values(normalizedErrors).flat()[0];
    //             toast.error(firstError || 'Validation error');
    //         } else if (error instanceof Error) {
    //             toast.error(error.message);
    //         } else {
    //             toast.error('Failed to submit user data');
    //         }
    //     }
    // };
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
    }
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
        // if (nextIndex < tabs.length) {
        //     setActive(tabs[nextIndex]);
        // }
        if (currentIndex == 0 && selectedAgentId && selectedListingId) {
            setActive(tabs[nextIndex]);
        }
        if (currentIndex == 1 && selectedServices.length !== 0) {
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
            return false;
        } else if (active === 'contact') {
            return false;
        } else if (active === 'order') {
            return false;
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
                    {active !== "property" && (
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
                    ) : (
                        <Button
                            onClick={handleSubmit}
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
                        // onClick={() => setActive("property")}
                        className={`px-4 py-2 rounded-[6px] text-sm font-bold w-[110px] md:w-[180px] h-[35px]
          ${active === "property" ? "bg-[#4290E9] text-white" : "bg-[#E4E4E4] text-[#666666]"}`}
                    >
                        PROPERTY
                    </button>
                    <button
                        // onClick={() => setActive("services")}
                        className={`px-4 py-2 rounded-[6px] text-sm font-bold w-[110px] md:w-[180px] h-[35px]
                ${active === "services" ? "bg-[#4290E9] text-white" : "bg-[#E4E4E4] text-[#666666]"}`}
                    >
                        SERVICES
                    </button>
                    <button
                        // onClick={() => setActive("schedule")}
                        className={`px-4 py-2 rounded-[6px] text-sm font-bold w-[110px] md:w-[180px] h-[35px]
          ${active === "schedule" ? "bg-[#4290E9] text-white" : "bg-[#E4E4E4] text-[#666666]"}`}
                    >
                        SCHEDULE
                    </button>
                    <button
                        // onClick={() => setActive("contact")}
                        className={`px-4 py-2 rounded-[6px] text-sm font-bold w-[110px] md:w-[180px] h-[35px]
          ${active === "contact" ? "bg-[#4290E9] text-white" : "bg-[#E4E4E4] text-[#666666]"}`}
                    >
                        CONTACT
                    </button>
                    <button
                        // onClick={() => setActive("order")}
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
                        <Confirmation />
                    </div>
                )}
            </div>
        </div >
        // </OrderProvider>

    )
}

export default OrderForm