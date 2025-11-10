"use client";

import * as React from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { login } from "../../login-user/login";
import { Input } from "@/components/ui/input";
import { useAppContext } from "@/app/context/AppContext";
interface RealtorSignInModalProps {
    open: boolean;
    setOpen: (value: boolean) => void;
    setagentSession: (value: string) => void;
}

export const RealtorSignInModal: React.FC<RealtorSignInModalProps> = ({ open, setOpen, setagentSession }) => {
    const [email, setEmail] = React.useState('')
    const [password, setPassword] = React.useState('')
    const [errors, setErrors] = React.useState<{ email: boolean; password: boolean }>({
        email: false,
        password: false,
    })
    const [isLoading, setIsLoading] = React.useState(false);
    const { setUserType } = useAppContext();

    const handleLogin = async (e: React.FormEvent) => {

        e.preventDefault();
        const isValidEmail = (email: string) =>
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

        const newErrors = {
            email: email.trim() === '' || !isValidEmail(email),
            password: password.trim() === '' || password.length < 6,
        };

        setErrors(newErrors)

        const hasError = Object.values(newErrors).some(Boolean)
        if (hasError) return
        setIsLoading(true)
        try {
            const response = await login({ email, password, role: 'agent' });

            console.log('Login successful:', response);
            toast.success('Login successfully')
            setagentSession(response.data.token)
            localStorage.setItem('agentSession', response.data.token);
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('userInfo', JSON.stringify(response.data.user));
            setUserType(response.data.type === 'user' ? 'admin' : response.data.type)
            setIsLoading(false)
            setOpen(false)
        } catch (error: unknown) {
            if (error instanceof Error) {
                setIsLoading(false)
                console.error(error.message);
                toast.error(error.message)
            }
            setIsLoading(false)
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>

            <DialogContent className="sm:max-w-md rounded-lg p-6 font-alexandria">
                <DialogHeader className="flex flex-row justify-between items-center mb-2">
                    <DialogTitle className="text-[#4290E9] font-semibold text-[18px] border-b-[1px]">
                        REALTOR SIGN IN
                    </DialogTitle>

                </DialogHeader>
                <form className="space-y-3">
                    <div className='flex flex-col gap-[10px]'>
                        <label className={`text-[14px] font-[500] ${errors.email ? 'text-red-500' : ''}`} htmlFor="email">Email Address</label>
                        <Input
                            type='email'
                            id='email'
                            name='email'
                            placeholder='taylor.tayburn@mail.com'
                            className={`h-[42px] border-[2px] border-solid border-[#BBBBBB] rounded-[6px] ${errors.email ? 'border-red-500' : 'border-[#BBBBBB]'}`}
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value)
                                if (errors.email && e.target.value.trim() !== '') {
                                    setErrors(prev => ({ ...prev, email: false }))
                                }
                            }}
                        />
                        {errors.email && (
                            <span className="text-red-500 text-sm">Enter a valid email</span>
                        )}
                    </div>
                    <div className='flex flex-col gap-[10px]'>
                        <label
                            className={`text-[14px] font-[500] ${errors.password ? 'text-red-500' : ''}`}
                            htmlFor="password">Password</label>
                        <Input
                            id='password'
                            name='password'
                            type='password'
                            placeholder='********'
                            className={`h-[42px] border-[2px] border-solid border-[#BBBBBB] rounded-[6px] ${errors.password ? 'border-red-500' : 'border-[#BBBBBB]'}`}
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value)
                                if (errors.password && e.target.value.trim() !== '') {
                                    setErrors(prev => ({ ...prev, password: false }))
                                }
                            }}
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end space-x-3 pt-2">
                        <DialogClose asChild>
                            <Button
                                onClick={() => setOpen(false)}
                                variant="outline"
                                className="border-[#4290E9] text-[#4290E9] hover:bg-blue-50"
                            >
                                Cancel
                            </Button>
                        </DialogClose>

                        <Button
                            onClick={handleLogin}
                            className="bg-[#4290E9] hover:bg-blue-600 text-white">
                            {isLoading ? "Loging in ..." : 'Login'}

                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
