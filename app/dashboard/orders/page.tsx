"use client";
import QuickViewCard, { AgentData, VendorData } from '@/components/QuickViewCard';
import React, { useEffect, useState } from 'react'
import Link from 'next/link';
import { toast } from 'sonner';
import OrderTable from './components/OrdersTable';
import { Delete, Get } from './orders';
import { Address } from '@/components/VendorTable';
export type Order = {
    id: number;
    uuid: string;
    full_name: string;
    email: string;
    property_id: number;
    vendor_id: number;
    agent_id: number;
    amount: string;
    property_address: string;
    property_location: string;
    vendor_address: string;
    vendor_location: string;
    order_status: string;
    payment_status: string;
    created_at: string;
    updated_at: string;
    agent: Agent;
    vendor: Vendor;
    property: Property;
};

type Agent = {
    uuid: string;
    first_name: string;
    last_name: string;
    role_id: number;
    email: string;
    email_cc: string;
    primary_phone: string;
    secondary_phone?: string;
    company_name: string;
    website: string;
    license_number: string;
    certifications: string[];
    headquarter_address: string;
    notes: string;
    co_agents: CoAgent[];
    requires_payment: boolean;
    status: boolean;
    payment_status: string;
    avatar: string;
    company_logo: string;
    company_banner: string;
    created_at: string;
    updated_at: string;
    avatar_url: string;
    company_logo_url: string;
    company_banner_url: string;
};

type CoAgent = {
    name: string;
    email: string;
    primary_phone: string;
    split: string;
};

type Vendor = {
    uuid: string;
    first_name: string;
    last_name: string;
    full_name: string;
    company_name: string;
    addresses: Address[];
    email: string;
    secondary_email: string;
    notification_email: boolean;
    email_type: string | null;
    primary_phone: string;
    secondary_phone?: string;
    name_on_booking: boolean;
    review_files: boolean;
    sync_google_calendar: boolean;
    sync_google: boolean;
    avatar_url?: string;
    sync_email: string;
    avatar: string | null;
    status: boolean;
    created_at: string;
    updated_at: string;
};

type Property = {
    id: number;
    uuid: string;
    listing_price: string;
    mls_number: string;
    bedrooms: number;
    bathrooms: string;
    square_footage: number;
    lot_size: string;
    year_constructed: number;
    parking_spots: number;
    property_type: string;
    property_status: string;
    heading: string;
    description: string;
    suite: string | null;
    address: string;
    city: string;
    province: string;
    postal_code: string;
    country: string;
    tour_activated: boolean;
    publish_date: string | null;
    property_website: string | null;
    mls_property: string | null;
    occupancy: string;
    media_creator_access: string | null;
    instructions: string | null;
    animals_on_property: boolean;
    co_agents: CoAgent[];
    send_statistics_email: boolean;
    statistics_email_frequency: string | null;
    statistics_email_recipients: string[];
    created_at: string;
    updated_at: string;
    status: boolean;
    agent_id: number;
};


const Page = () => {
    const [showForm, setShowForm] = useState(false)
    const [showCard, setShowCard] = React.useState(false);
    const [type, setType] = React.useState('');
    const [showHeader, setShowHeader] = useState(true)
    const [orderData, setOrderData] = useState<Order[]>([]);

    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<boolean>(false);

    const [selectedData, setSelectedData] = useState<VendorData | null>(null);
    const [selectedData1, setSelectedData1] = useState<AgentData | null>(null);

    console.log(showForm);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            console.log('Token not found.')
            setLoading(false);
            setError(true);
            return;
        }

        setLoading(true);
        setError(false);


        Get(token)
            .then(data => {
                setOrderData(Array.isArray(data.data) ? data.data : [])

            })
            .catch(err => {
                console.log(err.message)
                setError(true);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const handleDelete = async (userId: string) => {
        try {
            const token = localStorage.getItem('token') || '';
            await Delete(userId, token);
            toast.success('Order deleted successfully');
            setOrderData(prev => prev.filter(order => order.uuid !== userId));
        } catch (error) {
            if (error instanceof Error) {
                console.error('Delete failed:', error.message);
                toast.error(error.message || 'Failed to delete Order');
            } else {
                console.error('Delete failed:', error);
                toast.error('Failed to delete Order');
            }
        }
    };
    const length = orderData.length;
    console.log("subaccount data", orderData)
    return (
        <div>

            <div className='w-full h-[80px] bg-[#E4E4E4] font-alexandria  z-10 relative  flex justify-between px-[20px] items-center' style={{ boxShadow: "0px 4px 4px #0000001F" }} >
                <p className='text-[16px] md:text-[24px] font-[400]  text-[#4290E9]'>Orders ({length})</p>
                <Link href={'/dashboard/orders/create'} onClick={() => {
                    setShowHeader(false)
                    setShowForm(true)
                }} className='w-[110px] md:w-[143px] h-[35px] md:h-[44px]  justify-center rounded-[6px] border-[1px] border-[#4290E9] bg-[#4290E9] text-[14px] md:text-[16px] font-[400] text-[#EEEEEE] flex gap-[5px] items-center hover:text-[#fff] hover:bg-[#4290E9]'>+ New Order</Link>
            </div>

            <div className="w-full">
                <OrderTable
                    OrderData={orderData}
                    showHeader={showHeader}
                    setShowHeader={setShowHeader}
                    onQuickView={(selectedType, data) => {
                        setShowCard(true);
                        setType(selectedType);
                        setSelectedData(data);
                    }}
                    onQuickView1={(selectedType, data) => {
                        setShowCard(true);
                        setType(selectedType);
                        setSelectedData1(data);
                    }}
                    onDelete={handleDelete}
                    loading={loading}
                    error={error}
                />
                {(type === "agent") && showCard && selectedData1 && (
                    <QuickViewCard
                        type="agent"
                        data={selectedData1}
                        onClose={() => setShowCard(false)}
                    />
                )}
                {(type === "vendor") && showCard && selectedData && (
                    <QuickViewCard
                        type="vendors"
                        data={selectedData}
                        onClose={() => setShowCard(false)}
                    />
                )}

            </div>
        </div >
    )
}

export default Page