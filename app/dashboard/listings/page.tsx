"use client";
import React, { useEffect, useState } from 'react'
import QuickViewCard from '@/components/QuickViewCard';
import ListingsTable from '@/components/ListingsTable';
import Link from 'next/link';
import { GetListing } from './listing';


export interface Listings {
    uuid: string
    full_name?: string;
    company?: string;
    address: string;
    listing_price: number;
    bedrooms: number;
    bathrooms: number;
    square_footage: number;
    year_constructed: number;
    parking_spots: string;
    property_type: string;
    lot_size: string;
    property_status: string;
    stats: {
        photos: number;
        tours: number;
        visitors: number;
        imageViews: number;
    };
    activity?: string;
    postal_code?: string;
    province?: string;
    city?: string;
    country?: string;
    agent?: { full_name: string };
    created_at?: Date;
    status?: boolean;
    orders?: string[]
}


const Page = () => {
    const [showCard, setShowCard] = React.useState(false);
    const [type, setType] = React.useState('');
    console.log(type);
    const [listingsData, setListingsData] = useState<Listings[]>([]);
    const [selectedData, setSelectedData] = useState<Listings | null>(null);

    console.log('listingsData', listingsData);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            console.log('Token not found.')
            return;
        }

        GetListing(token)
            .then(data => setListingsData(Array.isArray(data.data) ? data.data : []))
            .catch(err => console.log(err.message));
    }, []);


    return (
        <div>
            <div className='w-full  h-[80px] bg-[#E4E4E4] font-alexandria  z-10 relative  flex justify-between px-[20px] items-center' style={{ boxShadow: "0px 4px 4px #0000001F" }} >
                <p className='text-[16px] md:text-[24px] font-[400]  text-[#4290E9]'>Listings (7)</p>
                <Link href={'/dashboard/listings/create'}
                    className='w-[110px] rounded-[6px] md:w-[143px] h-[35px] md:h-[44px] border-[1px] border-[#4290E9] bg-[#EEEEEE] text-[14px] md:text-[16px] font-[400] text-[#4290E9] flex gap-[5px] justify-center items-center hover:text-[#fff] hover:bg-[#4290E9]'>+ New Listing</Link>
            </div>

            <>
                <div className="w-full">
                    <ListingsTable
                        data={listingsData}
                        setListingsData={setListingsData}
                        onQuickView={(selectedType, data) => {
                            setShowCard(true);
                            setType(selectedType);
                            setSelectedData(data);
                        }}
                    />
                    {showCard &&
                        // (type === 'agent' ? (
                        //     <QuickViewCard
                        //         type="agent"
                        //         data={{
                        //             avatar_url: "/kira.jpg",
                        //             full_name: "Kira Kiravarga",
                        //             company: "Kira Realtor Services",
                        //             address: "1254 Burrard Street",
                        //             email: "kirak@mail.com",
                        //             mobile: "604-778-1247",
                        //             office: "604-484-5585",
                        //             notes:
                        //                 "Top rated, pays on time, treat with extra care. Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
                        //             activity: "No records"
                        //         }}
                        //         onClose={() => setShowCard(false)}
                        //     />
                        // ) : (
                            selectedData && (
                                <QuickViewCard
                                    type="listing"
                                    data={selectedData}
                                    onClose={() => setShowCard(false)}
                                />
                            )
                        // ))
                    }


                </div>
            </>
        </div >
    )
}

export default Page