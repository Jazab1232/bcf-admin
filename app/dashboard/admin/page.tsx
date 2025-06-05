"use client";
import AdminForm from '@/components/AdminForm';
import AdminTable from '@/components/AdminTable';
import QuickViewCard from '@/components/QuickViewCard';
import { Button } from '@/components/ui/button';
import React, { useState } from 'react'

const Page = () => {
    const [showForm, setShowForm] = useState(false)
    const [showCard, setShowCard] = React.useState(false);
    const [type, setType] = React.useState('');
    const [showHeader, setShowHeader] = useState(true)
    console.log('type', type)
    return (
        <div>
            {showHeader && (
                <div className='w-full h-[80px] bg-[#E4E4E4] font-alexandria  z-10 relative  flex justify-between px-[20px] items-center' style={{ boxShadow: "0px 4px 4px #0000001F" }} >
                    <p className='text-[16px] md:text-[24px] font-[400]  text-[#4290E9]'>Administrators</p>
                    <Button onClick={() => {
                        console.log('Button Clicked');
                        setShowHeader(false)
                        setShowForm(true)
                    }} className='w-[110px] md:w-[143px] h-[35px] md:h-[44px] border-[1px] border-[#4290E9] bg-[#4290E9] text-[14px] md:text-[16px] font-[400] text-[#EEEEEE] flex gap-[5px] items-center hover:text-[#fff] hover:bg-[#4290E9]'>+ Admin</Button>
                </div>
            )}
            {
                showForm ?
                    <>
                        <AdminForm />
                    </>
                    :
                    <>
                        <div className="w-full">
                            <AdminTable showHeader={showHeader} setShowHeader={setShowHeader}
                                onQuickView={(selectedType: string) => {
                                    setShowCard(true);
                                    setType(selectedType);
                                }}
                            />
                            {showCard &&
                                (
                                    <QuickViewCard
                                        type="admin"
                                        data={{
                                            profileImage: "/kira.jpg",
                                            name: "Taylor Tayburn",
                                            role: "Administrator",
                                            access: "Full",
                                            address: "1254 Burrard Street",
                                            email: "taylortayburn@gmail.com",
                                            phoneNumber: "604-778-1247",
                                            cellPhone: "604-484-5585",
                                        }}
                                        onClose={() => setShowCard(false)}
                                    />
                                )
                            }
                        </div>
                    </>
            }
        </div >
    )
}

export default Page