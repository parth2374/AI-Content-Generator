'use client'

import { TotalUsageContext } from '@/app/(context)/TotalUsageContext'
import { UpdateCreditUsageContext } from '@/app/(context)/UpdateCreditUsageContext'
import { Button } from '@/components/ui/button'
import { db } from '@/utils/db'
import { AIOutput } from '@/utils/schema'
import { useUser } from '@clerk/nextjs'
import { eq } from 'drizzle-orm'
import Link from 'next/link'
import React, { useContext, useEffect } from 'react'

interface PROPS {
  closeSideNav: () => void;
}

const UsageTrack = ({ closeSideNav }: PROPS) => {

  const { user } = useUser();
  const { totalUsage, setTotalUsage } = useContext(TotalUsageContext);
  const { updateCreditUsage, setUpdateCreditUsage } = useContext(UpdateCreditUsageContext);

  const GetData = async () => {
    /** @ts-ignore */
    const result = await db.select().from(AIOutput).where(eq(AIOutput?.createdBy, user?.primaryEmailAddress?.emailAddress))

    GetTotalUsage(result);
  }

  useEffect(() => {
    user && GetData();
  }, [user])

  useEffect(() => {
    user && GetData();
  }, [updateCreditUsage && user]);

  const GetTotalUsage = (result: any) => {
    let total: number = 0;
    /** @ts-ignore */
    result.forEach(element => {
      total = total + Number(element?.aiResponse?.length)
    })

    setTotalUsage(total)
  }

  return (
    <div className='m-5'>
      <div className='bg-primary text-white p-3 rounded-lg shadow-xl'>
        <h2 className='font-medium'>Credits</h2>
        <div className='h-2 bg-[#9981f9] w-full rounded-full mt-3'>
          { totalUsage <= 10000 ?
            <div className='h-2 bg-white rounded-full relative' style={{ width: (totalUsage / 10000) * 100 + "%" }}></div>
            :
            <div className='h-2 bg-white rounded-full relative' style={{ width: (10000 / 10000) * 100 + "%" }}></div>
          }
        </div>
        { totalUsage <= 10000 ?
          <h2 className='text-sm my-2'>{totalUsage}/10,000 credits used</h2>
        :
          <h2 className='text-sm my-2'>10,000/10,000 credits used</h2>
        }
      </div>
      <Link href={'/dashboard/billing'}><Button variant={'secondary'} onClick={closeSideNav} className='w-full mt-3 mb-10 md:mb-3 lg:mb-3 text-primary shadow-md'>Upgrade</Button></Link>
    </div>
  )
}

export default UsageTrack
// rounded-full mt-3
