"use client"
import GlobalSettings from '@/components/GlobalSettings'
import SaveDialog from '@/components/SaveDialog'
import { Button } from '@/components/ui/button'
import React, { useState } from 'react'

const Page = () => {
    const [openSaveDialog, setOpenSaveDialog] = useState(false);
    return (
        <div className='font-alexandria'>
            <div className='w-full h-[80px] bg-[#E4E4E4] font-alexandria  z-10 relative  flex justify-between px-[20px] items-center' style={{ boxShadow: "0px 4px 4px #0000001F" }} >
                <p className='text-[16px] md:text-[24px] font-[400]  text-[#4290E9]'>Global Settings</p>
                <Button onClick={() => setOpenSaveDialog(true)} className='w-[110px] md:w-[143px] h-[35px] md:h-[44px] border-[1px] border-[#4290E9] bg-[#4290E9] text-[14px] md:text-[16px] font-[400] text-[#EEEEEE] flex gap-[5px] items-center hover:text-[#fff] hover:bg-[#4290E9]'>Save Changes</Button>
            </div>
            <div>
                <GlobalSettings />
            </div>
            <SaveDialog
                open={openSaveDialog}
                setOpen={setOpenSaveDialog}
            />
        </div>
    )
}

export default Page