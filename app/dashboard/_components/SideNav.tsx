'use client'

import { FileClock, Home, Settings, WalletCards } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect } from 'react'
import UsageTrack from './UsageTrack'

interface PROPS {
    closeSideNav: any;
}

const SideNav = ({ closeSideNav }: PROPS) => {

    const MenuList = [
        {
            name: 'Home',
            icon: Home,
            path: '/dashboard'
        },
        {
            name: 'History',
            icon: FileClock,
            path: '/dashboard/history'
        },
        {
            name: 'Billing',
            icon: WalletCards,
            path: '/dashboard/billing'
        },
        {
            name: 'Settings',
            icon: Settings,
            path: '/dashboard/setting'
        },
    ]

    const path = usePathname();

    useEffect(() => {
        // console.log(path)
    }, [])

    return (
        <div className='h-screen relative p-5 shadow-sm border mt-4 md:mt-0 lg:mt-0'>
            <div className='flex justify-center'>
                <img src={'https://www.logoai.com/oss/icons/2021/10/27/l1eXTxm2w7TM6t9.png'} alt='logo' width={60} height={60} />
            </div>

            <div className='mt-10'>
                {MenuList.map((menu, index) => (
                    <Link href={menu.path}>
                        <div onClick={closeSideNav} className={`flex gap-2 mb-2 p-3 hover:bg-primary hover:text-white rounded-lg cursor-pointer items-center ${path==menu.path && 'bg-primary text-white'}`}>
                            <menu.icon className='h-6 w-6' />
                            <h2 className='text-lg'>{menu.name}</h2>
                        </div>
                    </Link>
                ))}
            </div>
            <div className='absolute bottom-10 left-0 w-full mb-12 md:mb-0 lg:mb-0'>
                <UsageTrack closeSideNav={closeSideNav} />
            </div>
        </div>
    )
}

export default SideNav
