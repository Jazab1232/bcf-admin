import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import React from 'react'
import { Order } from '../../orders/page'
import dayjs from 'dayjs';
import { Services } from '../../services/page';
// import EditSquareFootage from './EditSquareFootage'
// import EditAppointmentTab from './EditAppointmentTab'
interface HistoryProps {
    currentOrder: Order | undefined
    servicesData: Services[]
}
function HistoryTab({ currentOrder, servicesData }: HistoryProps) {
    console.log('servicesData', servicesData);

    return (
        <div className="">
            <h1 className='mb-[10px]'>History</h1>
            <div className='h-[42px] w-full grid grid-cols-4 text-[14px] text-[#424242] border border-[#BBBBBB] rounded-[6px] items-center px-[10px]'>
                <p>Subject</p>
                <p>Created By</p>
                <p>Time</p>
                <p>Date</p>
            </div>
            <div>
                {
                    currentOrder?.logs?.map((log, idx: number) => {
                        const dateObj = dayjs(log.created_at)
                        const date = dateObj.format('MM/DD/YY');
                        const time = dateObj.format('hh:mmA');
                        return <Accordion key={idx} type="single" collapsible className="w-full  border border-[#BBBBBB] rounded-[6px] my-[20px]">
                            <AccordionItem value="item-1">
                                <AccordionTrigger className="p-0 px-[10px] hover:no-underline ">
                                    <div className="h-[42px] w-full grid grid-cols-4 text-[14px] text-[#424242] text-left items-center  ">
                                        <p className=''>Order {log.action}</p>
                                        <p className='pl-[5px]'>Created By</p>
                                        <p className='pl-[5px]'>{time}</p>
                                        <p className='pl-[10px]'>{date}</p>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <div className="p-4 bg-gray-50 text-sm text-gray-700">
                                        <div>
                                            {log?.data?.after?.services &&
                                                <h1> Updated</h1>
                                            }
                                            {log?.data?.after?.services &&
                                                <div className='grid grid-cols-6 my-4 px-4'>
                                                    <h1 className='col-span-4'>Service</h1>
                                                    <h1 className='col-span-2'>Option</h1>
                                                </div>}
                                            {log?.data?.after?.services?.map((logService, i: number) => {
                                                const matchedService = servicesData?.find(service => service.id === Number(logService.service_id));
                                                const matchedOption = matchedService?.product_options?.find(opt => opt.id === logService.option_id);

                                                return (
                                                    <div key={i} className="mb-3 grid grid-cols-6 gap-x-3 px-4 ">
                                                        <p className='border border-[#BBBBBB] bg-[#EEEEEE] rounded-[6px] col-span-4 h-[42px] px-[10px] flex items-center'>{matchedService?.name || 'Unknown Service'}</p>
                                                        <p className='border border-[#BBBBBB] bg-[#EEEEEE] rounded-[6px] col-span-2 h-[42px] px-[10px] flex items-center'>{matchedOption?.title || 'Unknown Option'}</p>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                        <div >
                                            {log?.data?.before?.services &&
                                                <h1 className='mt-2'>Old Version</h1>
                                            }
                                            {log?.data?.before?.services &&
                                                <div className='grid grid-cols-6 my-4 px-4'>
                                                    <h1 className='col-span-4'>Service</h1>
                                                    <h1 className='col-span-2'>Option</h1>
                                                </div>}
                                            <div>
                                                {log?.data?.before?.services?.map((logService, i: number) => {
                                                    const matchedService = servicesData?.find(service => service.id === Number(logService.service_id));
                                                    const matchedOption = matchedService?.product_options?.find(opt => opt.id === logService.option_id);

                                                    return (
                                                        <div key={i} className="mb-3 grid grid-cols-6 gap-x-3 px-4">
                                                            <p className='border border-[#BBBBBB] bg-[#EEEEEE] rounded-[6px] col-span-4 h-[42px] px-[10px] flex items-center'>{matchedService?.name || 'Unknown Service'}</p>
                                                            <p className='border border-[#BBBBBB] bg-[#EEEEEE] rounded-[6px] col-span-2 h-[42px] px-[10px] flex items-center'>{matchedOption?.title || 'Unknown Option'}</p>
                                                        </div>
                                                    )
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    })
                }

            </div>
        </div>
    )
}

export default HistoryTab