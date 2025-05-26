'use client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function LoginUser() {
    const [email, setEmail] = React.useState('')
    const [password, setPassword] = React.useState('')
    const sendWelcomeEmail = async () => {
        const response = await fetch('/api/send-welcome-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email }),
        })
        const result = await response.json()
        console.log(result);
    }

    return (
        <div className='w-full flex justify-center items-start pt-[80px]'>
            <div className='w-[400px] flex flex-col gap-[25px]'>
                <Image
                    src="/bcfloor.png"
                    alt="logo"
                    width={180}
                    height={100}
                    className="mx-auto" />
                <Link href={'#'} className='flex justify-center items-center bg-[#4290E9] hover:bg-[#357AD1] rounded-[6px] h-[42px] font-[600] text-[20px] text-[white]'>Login with Google</Link>
                <div className='flex flex-col gap-[10px]'>
                    <label className='text-[14px] font-[500]' htmlFor="email">Email Address</label>
                    <Input
                        type='email'
                        placeholder='taylor.tayburn@mail.com'
                        className='h-[42px] border-[2px] border-solid border-[#BBBBBB] rounded-[6px]'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className='flex flex-col gap-[10px]'>
                    <label className='text-[14px] font-[500]' htmlFor="password">Password</label>
                    <Input
                        type='password'
                        placeholder='********'
                        className='h-[42px] border-[2px] border-solid border-[#BBBBBB] rounded-[6px]'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <Button onClick={sendWelcomeEmail} className='flex justify-center items-center bg-[#fff] hover:bg-[#4290E9] hover:text-[#fff] border-[1px] border-[#4290E9] text-[#4290E9] rounded-[6px] h-[42px] font-[600] text-[20px]'>Login</Button>
                <div className='flex justify-center'>
                    <Link href="/forget-password" className='w-fit text-[#4290E9] border-b-[1px] leading-[18px] border-[#4290E9] text-[16px] font-[400] text-center'>Forgot Password</Link>
                </div>
                <p className='text-[10px] text-[#666666] font-[400] mx-auto'>Powered by Tojuco Software 2025</p>
            </div>
        </div>
    )
}

export default LoginUser