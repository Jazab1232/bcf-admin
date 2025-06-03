import React from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Textarea } from './ui/textarea'
import { Button } from './ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { Switch } from './ui/switch'
import { Label } from './ui/label'
import { Calendar, Copy, Plus } from 'lucide-react'
import { TagsInput } from './TagsInput'

const ListingsFrom = () => {
    return (
        <div className='font-alexandria'>
            <div className='w-full h-[160px] bg-[#4290E9] flex flex-col md:flex-row justify-between items-start py-[32px] px-[25px]'>
                <p className='text-[14px] md:text-[20px] font-[500] text-[#F2F2F2]'>4445 Parker St, Burnaby, BC, V5B 4K6 <br /> Canada</p>
                <p className='text-[12px] md:text-[16px] font-[500] text-[#F2F2F2ff]'>BC Floor Plans</p>
            </div>
            <div>
                <form >
                    <Accordion type="multiple" defaultValue={["property", "additional", "statistics"]} className="w-full space-y-4">
                        <AccordionItem value="property">
                            <AccordionTrigger className='px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] text-[#4290E9] text-[18px] font-[600] uppercase [&>svg]:text-[#4290E9]  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current'>Property Details</AccordionTrigger>
                            <AccordionContent className="grid gap-4">
                                <div className='w-full flex flex-col items-center'>
                                    <div className='w-full md:w-[410px] py-[32px] px-[10px] md:px-0 flex justify-center flex-col gap-[16px] text-[#424242] text-[14px] font-[400]'>
                                        <p>Add all requires details for listing</p>
                                        <div className='grid grid-cols-2 gap-[16px]'>
                                            <div>
                                                <label htmlFor="">Listing Price (CAD)</label>
                                                <Input placeholder='$844,500' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                            </div>
                                            <div>
                                                <label htmlFor="">MLS#</label>
                                                <Input placeholder='A2206608' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                            </div>
                                            <div>
                                                <label htmlFor="">Bedrooms</label>
                                                <Input placeholder='3' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="number" />
                                            </div>
                                            <div>
                                                <label htmlFor="">Bathrooms</label>
                                                <Input placeholder='3' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="number" />
                                            </div>
                                            <div>
                                                <label htmlFor="">Square Footage</label>
                                                <Input placeholder='2230 sq. ft.' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                            </div>
                                            <div>
                                                <label htmlFor="">Lot Size (Acres)</label>
                                                <Input placeholder='0-4,050 sq. ft.' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="number" />
                                            </div>
                                            <div>
                                                <label htmlFor="">Year Contstructed</label>
                                                <Input placeholder='2020' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                            </div>
                                            <div>
                                                <label htmlFor="">Parking Spots</label>
                                                <Input placeholder='3' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                            </div>
                                            <div className='col-span-2'>
                                                <label htmlFor="">Parking Spots</label>
                                                <Select onValueChange={(value) => console.log(value)} >
                                                    <SelectTrigger className="w-full  h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]">
                                                        <SelectValue placeholder="Detached Home" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="detached">Detached Home</SelectItem>
                                                        <SelectItem value="semi">Semi-Detached</SelectItem>
                                                        <SelectItem value="townhouse">Townhouse</SelectItem>
                                                        <SelectItem value="condo">Condo</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className='col-span-2'>
                                                <label htmlFor="">Property Status</label>
                                                <Select onValueChange={(value) => console.log(value)} >
                                                    <SelectTrigger className="w-full  h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]">
                                                        <SelectValue placeholder="Just listed" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="detached">Just listed</SelectItem>
                                                        <SelectItem value="semi">Semi-Detached</SelectItem>
                                                        <SelectItem value="townhouse">Townhouse</SelectItem>
                                                        <SelectItem value="condo">Condo</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className='col-span-2'>
                                                <label htmlFor="">Heading</label>
                                                <Input placeholder='Single Family Detached Starter Home' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                            </div>
                                            <div className='col-span-2'>
                                                <label htmlFor="">Description</label>
                                                {/* <Input placeholder='Single Family Detached Starter Home' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" /> */}
                                                <Textarea placeholder='This lovely home' className='w-full resize-none h-[200px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' />
                                            </div>
                                            <div className='col-span-2 grid grid-cols-5 gap-x-[16px]'>
                                                <div>
                                                    <label htmlFor="">Suite</label>
                                                    <Input placeholder='' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                                </div>
                                                <div className='col-span-4'>
                                                    <label htmlFor="">Address</label>
                                                    <Input placeholder='4445 Parker St' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                                </div>
                                            </div>
                                            <div>
                                                <label htmlFor="">City</label>
                                                <Input placeholder='Burnaby' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                            </div>
                                            <div className=''>
                                                <label htmlFor="">Province</label>
                                                <Select onValueChange={(value) => console.log(value)} >
                                                    <SelectTrigger className="w-full  h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]">
                                                        <SelectValue placeholder="BC" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="detached">BC</SelectItem>
                                                        <SelectItem value="semi">Semi-Detached</SelectItem>
                                                        <SelectItem value="townhouse">Townhouse</SelectItem>
                                                        <SelectItem value="condo">Condo</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div>
                                                <label htmlFor="">Postal Code</label>
                                                <Input placeholder='V5H 0H4' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                            </div>
                                            <div>
                                                <label htmlFor="" className='whitespace-nowrap'>Country (default Canada)</label>
                                                <Input placeholder='Canada' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                            </div>

                                        </div>
                                    </div>
                                    <div className='w-full h-[200px] md:h-[560px]'>
                                        <iframe
                                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d83357.52320128103!2d-123.04024198044628!3d49.23995664757976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x548677a8219c8373%3A0xdd0a72738752b169!2sBurnaby%2C%20BC%2C%20Canada!5e0!3m2!1sen!2s!4v1748548645299!5m2!1sen!2s"
                                            width="100%"
                                            height="100%"
                                            allowFullScreen
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                            className="border-0"
                                            title="Google Map - Burnaby, BC"
                                        ></iframe>
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="additional">
                            <AccordionTrigger className='px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] text-[#4290E9] text-[18px] font-[600] uppercase [&>svg]:text-[#4290E9]  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current'>Property Details</AccordionTrigger>
                            <AccordionContent className="grid gap-4">
                                <div className='w-full flex flex-col items-center'>
                                    <div className='w-full md:w-[410px] py-[32px] px-[10px] md:px-0 flex justify-center flex-col gap-[16px] text-[#424242] text-[14px] font-[400]'>
                                        <div className='p-[8px] flex flex-col items-center justify-center border-[1px] border-dashed border-[#BBBBBB] rounded-[6px]'>
                                            <Button className='bg-[#BBBBBB] text-[20px] text-[#F2F2F2] font-[600] w-[330px] h-[44px] ' disabled>Processing</Button>
                                            <p className='text-[#7D7D7D] text-[14px]'>Orders are being processed. You will receive and email notification when file are uploaded for your to review.</p>
                                        </div>
                                        <div>
                                            <Table className='font-alexandria px-0 overflow-x-auto whitespace-nowrap'>
                                                <TableHeader >
                                                    <TableRow className='bg-[#E4E4E4] font-alexandria h-[54px] hover:bg-[#E4E4E4]'>
                                                        <TableHead className="pl-[20px] text-[14px] font-[700] text-[#666666]">Order</TableHead>
                                                        <TableHead className="text-[14px] font-[700] text-[#666666]">Total</TableHead>
                                                        <TableHead className="text-[14px] font-[700] text-[#666666]">Added</TableHead>
                                                        <TableHead className="text-[14px] font-[700] text-[#666666]">Status</TableHead>
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    <TableRow className='text-[15px] text-[#666666]'>
                                                        <TableCell className="pl-[20px] text-[15px] py-[19px] font-[400] text-[#4290E9]">0145</TableCell>
                                                        <TableCell className="text-[15px] py-[19px] font-[400] ">$960.00</TableCell>
                                                        <TableCell className="text-[15px] py-[19px] font-[400] ">Mar 14, 2025</TableCell>
                                                        <TableCell className="text-[10px] py-[19px] font-[400] "><span className='uppercase bg-[#E06D5E] text-[#F2F2F2] rounded-[10px] px-[7px] py-[2px]'>unpaid</span></TableCell>
                                                    </TableRow>
                                                    <TableRow className='text-[15px] text-[#666666]'>
                                                        <TableCell className="pl-[20px] text-[15px] py-[19px] font-[400] text-[#4290E9]">0134</TableCell>
                                                        <TableCell className="text-[15px] py-[19px] font-[400] ">$60.00</TableCell>
                                                        <TableCell className="text-[15px] py-[19px] font-[400] ">Mar 10, 2025</TableCell>
                                                        <TableCell className="text-[10px] py-[19px] font-[400] "><span className='uppercase bg-[#E06D5E] text-[#F2F2F2] rounded-[10px] px-[7px] py-[2px]'>unpaid</span></TableCell>
                                                    </TableRow>


                                                </TableBody>
                                            </Table>
                                        </div>
                                        <div className='flex items-center gap-[16px]'>
                                            <Switch className='!bg-[#E06D5E]' />
                                            <Label className='text-[14px] text-[#424242]'>Activate Tour</Label>
                                        </div>
                                        <div className='text-[#424242] w-full text-[14px] flex flex-col gap-[16px]'>
                                            <div className="w-full">
                                                <Label>Schedule Publish Date</Label>
                                                <div className='relative w-full '>
                                                    <Input

                                                        type="text"
                                                        className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]'
                                                    />
                                                    <Calendar className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-[#4290E9] h-[24px] w-[24px]" strokeWidth={1} />
                                                </div>
                                            </div>
                                            <div className=" w-full">
                                                <Label>Property Website</Label>
                                                <div className='relative w-full '>
                                                    <Input

                                                        type="text"
                                                        placeholder='company.bcfp.com/vendor/id=88392'
                                                        className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]'
                                                    />
                                                    <Copy className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-[#4290E9] h-[24px] w-[24px]" strokeWidth={1} />
                                                </div>
                                            </div>
                                            <div className=" w-full">
                                                <Label>MLS Property</Label>
                                                <div className='relative w-full '>
                                                    <Input

                                                        type="text"
                                                        placeholder='company.bcfp.com/mls/id=88392'
                                                        className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]'
                                                    />
                                                    <Copy className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-[#4290E9] h-[24px] w-[24px]" strokeWidth={1} />
                                                </div>
                                            </div>
                                            <div>
                                                <hr className='border-[#BBBBBB]' />
                                            </div>
                                            <div className='w-full'>
                                                <label htmlFor="">Occupancy</label>
                                                <Select onValueChange={(value) => console.log(value)} >
                                                    <SelectTrigger className="w-full  h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]">
                                                        <SelectValue placeholder="Single Vacant" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="detached">Single Vacant</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className='w-full'>
                                                <label htmlFor="">Media Creator Access</label>
                                                <Select onValueChange={(value) => console.log(value)} >
                                                    <SelectTrigger className="w-full  h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]">
                                                        <SelectValue placeholder="Lockbox" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="detached">Lockbox</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div>
                                                <Label htmlFor="">Instructions</Label>
                                                <Input placeholder='123457' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                            </div>
                                            <div>
                                                <Label htmlFor="">Animals On Property</Label>
                                                <Input placeholder='NO' className='h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] mt-[12px]' type="text" />
                                            </div>
                                            <div>
                                                <div className='flex justify-between mb-[12px]'>
                                                    <Label htmlFor="" className='mb-[12px]'>Co Agents</Label>
                                                    <p className='text-[#4290E9] flex gap-[10px] cursor-pointer'>Add<span className='flex bg-[#4290E9] w-[18px] h-[18px] rounded-[3px] justify-center items-center'><Plus className='text-[#F2F2F2] w-[12px]' /></span> </p>
                                                </div>
                                                <TagsInput />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="statistics">
                            <AccordionTrigger className='px-[14px] py-[19px] border-t-[1px] border-b-[1px] border-[#BBBBBB] h-[60px] bg-[#E4E4E4] text-[#4290E9] text-[18px] font-[600] uppercase [&>svg]:text-[#4290E9]  [&>svg]:w-6 [&>svg]:h-6  [&>svg]:stroke-[2] [&>svg]:stroke-current'>Statistics</AccordionTrigger>
                            <AccordionContent className="grid gap-4">
                                <div className='w-full flex flex-col items-center'>
                                    <div className='w-full md:w-[410px] py-[32px] px-[10px] md:px-0 flex justify-center flex-col gap-[16px] text-[#424242] text-[14px] font-[400]'>
                                        <div className='grid grid-cols-[36px_1fr_1fr] gap-x-[16px] place-items-center'>
                                            <Switch />
                                            <Label>Send Statistics Email</Label>
                                            <Select onValueChange={(value) => console.log(value)} >
                                                <SelectTrigger className="w-full  h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB]">
                                                    <SelectValue placeholder="Monthly" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="detached">Monthly</SelectItem>
                                                    <SelectItem value="semi">Yearly</SelectItem>

                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div>
                                            <div className='flex  mb-[12px]'>
                                                <p className='text-[#4290E9] flex gap-[10px] cursor-pointer'>Add<span className='flex bg-[#4290E9] w-[18px] h-[18px] rounded-[3px] justify-center items-center'><Plus className='text-[#F2F2F2] w-[12px]' /></span> </p>
                                            </div>
                                            <TagsInput />
                                        </div>
                                        <div className='grid grid-cols-4 gap-x-[16px]'>
                                            <div className='flex flex-col items-center px-[15px]'>
                                                <span className='text-[20px]'>0</span>
                                                <span className='text-[10px] text-center'>Photos Viewed</span>
                                            </div>

                                            <div className='flex flex-col items-center px-[15px]'>
                                                <span className='text-[20px]'>0</span>
                                                <span className='text-[10px] text-center'>Tour
                                                    Viewed</span>
                                            </div>
                                            <div className='flex flex-col items-center px-[15px]'>
                                                <span className='text-[20px]'>0</span>
                                                <span className='text-[10px] text-center'>Total
                                                    Visitors</span>
                                            </div>
                                            <div className='flex flex-col items-center px-[15px]'>
                                                <span className='text-[20px]'>0</span>
                                                <span className='text-[10px] text-center'>Visitor Image View</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </form>
            </div>
        </div>
    )
}

export default ListingsFrom