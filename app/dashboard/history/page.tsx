'use client'

import React, { useEffect, useState } from 'react';
import { AIOutput } from '@/utils/schema';
import { db } from '@/utils/db';
import { useUser } from '@clerk/nextjs';
import { eq } from 'drizzle-orm';
import { Button } from '@/components/ui/button';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Import the toast styles
import { Loader2Icon } from 'lucide-react';

const History = () => {
    const { user } = useUser();
    const [userDetails, setUserDetails] = useState<any>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchUserHistory = async () => {
            setLoading(true);
            if (user && user.primaryEmailAddress) {
                const email = user?.primaryEmailAddress?.emailAddress;
                const result = await db
                    .select()
                    .from(AIOutput)
                    .where(eq(AIOutput?.createdBy, email));

                console.log(result); // Check what you get from the database
                setUserDetails(result);
                setLoading(false);
            } else {
                console.log('User details not available');
                setLoading(false);
            }
        };

        fetchUserHistory();
    }, [user]);

    const countWords = (text: string) => {
        if (!text) return 0; // Return 0 if text is empty
        return text.trim().split(/\s+/).length; // Split by whitespace and count
    };

    // Function to copy text to clipboard
    const copyToClipboard = async (text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            toast.success('Copied to clipboard!');
        } catch (err: any) {
            toast.error('Failed to copy: ', err);
        }
    };

    return (
        <div className='bg-slate-100 pt-2 lg:pt-5 ps-2 lg:ps-5 pe-0 lg:pe-5'>
            <div className='bg-white pt-3 min-h-[84vh] rounded-xl'>
                <div className='ps-2 lg:ps-5 pe-0 lg:pe-5'>
                    <ToastContainer />
                    <h1 className='font-extrabold text-xl md:text-2xl lg:text-3xl'>History</h1>
                    <p className='text-gray-500 text-xs md:text-sm lg:text-sm pt-1 pb-3'>Search your previously generated AI content</p>
                    
                    {/* Scrollable Table Container */}
                    <div className='overflow-x-auto'>
                        {/* Table Header */}
                        {/* <div className='flex justify-between items-center pe-0 lg:pe-40 bg-gray-100 rounded-lg'>
                            <h1 className='text-[12px] lg:text-sm uppercase font-bold pt-3 pb-3 ps-2 lg:ps-5'>Template</h1>
                            <h1 className=' text-[12px] lg:text-sm uppercase font-bold pt-3 pb-3 ps-0 lg:ps-7'>AI Response</h1>
                            <h1 className='max-w-24 lg:max-w-0 min-w-24 lg:min-w-0 text-[12px] lg:text-sm uppercase font-bold pt-3 pb-3 ps-0 lg:ps-40'>Date</h1>
                            <h1 className='text-[12px] lg:text-sm uppercase font-bold pt-3 pb-3'>Words</h1>
                            <h1 className='text-[12px] lg:text-sm uppercase font-bold pt-3 pb-3 pe-2 lg:pe-0'>Copy</h1>
                        </div> */}
                        { loading ? <Loader2Icon className='animate-spin ms-[45%] md:ms-[55%] lg:ms-[50%] mt-[30%] md:mt-[40%] lg:mt-[20%]' /> :<>
                        { userDetails && userDetails.length > 0 ? ( <>

                        <div className='bg-gray-100 rounded-lg w-[500px] md:w-full lg:w-full'>
                            <div className='flex justify-between items-center rounded-lg w-full lg:w-10/12'>
                                <h1 className='text-[12px] lg:text-sm uppercase font-bold pt-3 pb-3 ps-2 md:ps-2 lg:ps-5 flex-shrink-0'>Template</h1>
                                <h1 className='text-[12px] lg:text-sm uppercase font-bold pt-3 pb-3 ps-10 md:ps-3 lg:ps-[70px] flex-shrink-0'>AI Response</h1>
                                <h1 className='text-[12px] lg:text-sm uppercase font-bold pt-3 pb-3 ps-24 md:ps-12 lg:ps-44 flex-shrink-0'>Date</h1>
                                <h1 className='text-[12px] lg:text-sm uppercase font-bold pt-3 pb-3 ps-12 md:ps-0 lg:ps-5 flex-shrink-0'>Words</h1>
                                <h1 className='text-[12px] lg:text-sm uppercase font-bold pt-3 pb-3 ps-12 md:ps-0 lg:ps-0 flex-shrink-0 pe-2 md:pe-10 lg:pe-0'>Copy</h1>
                            </div>
                        </div>

                        {/* Table Body */}
                        {/* {loading ?
                            <Loader2Icon className='animate-spin' />
                            : */}
                            
                                {userDetails.map((item: any, index: number) => (
                                    <div key={index}>
                                        <div className='flex justify-between items-center pe-0 lg:pe-36 ps-0 lg:ps-5 pt-2 pb-1'>
                                            <h1 className='max-w-24 lg:max-w-20 min-w-24 lg:min-w-20 line-clamp-3 pt-2 pb-1'>{item?.templateSlug}</h1>
                                            <h1 className='min-w-36 lg:min-w-64 max-w-36 lg:max-w-64 line-clamp-5 pt-2 pb-1'>{item?.aiResponse}</h1>
                                            <h1 className='pt-2 pb-1 ps-5 lg:ps-0'>{item?.createdAt}</h1>
                                            <h1 className='pt-2 pb-1 ps-7 lg:ps-0 min-w-20 lg:min-w-0 max-w-20 lg:max-w-0'>{countWords(item?.aiResponse)}</h1>
                                            <h1 className='uppercase pt-2 pb-1 ps-3 lg:ps-0 pe-5 lg:pe-0'>
                                                <Button className='w-[20vw] md:w-[8vw] lg:w-[5vw]' onClick={() => copyToClipboard(item?.aiResponse)}>Copy</Button>
                                            </h1>
                                        </div>
                                        <hr />
                                    </div>
                                ))}
                                </>) : (
                                <div className='flex flex-col items-center justify-center'>
                                    <img src='https://opendoodles.s3-us-west-1.amazonaws.com/clumsy.png' className='w-full md:w-full lg:w-[40%] mt-[10%] md:mt-[10%] lg:mt-[2%]' />
                                    <p className='mt-[10%] md:mt-[10%] lg:mt-[2%] font-bold text-sm md:text-xl lg:text-2xl text-center'>No searches found. Once you start searching, your history will show up here!</p>
                                </div>
                            )}
                            </>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default History;