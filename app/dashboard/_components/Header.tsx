import { Button } from '@/components/ui/button';
import { UserButton } from '@clerk/nextjs';
import { Menu, Search } from 'lucide-react'
import Link from 'next/link';
import React from 'react'

interface PROPS {
    toggleSideNav: any;
}

const Header = ({ toggleSideNav }: PROPS) => {
    return (
        <div className='p-5 gap-0 md:gap-5 lg:gap-0 shadow-sm border-b-2 flex justify-between items-center'>
            <div className='flex gap-2 items-center p-2 border rounded-md w-2/4 lg:max-w-lg'>
                <Search />
                <input type='text' placeholder='Search...' className='outline-none' />
            </div>
            <div className='flex gap-5 items-center'>
                <Link href={'/dashboard/billing'}>
                    <h2 className='bg-primary font-extrabold p-2 rounded-full text-xs text-center text-white px-3 hidden md:block'>
                        🔥 Join Membership for just $9.99/month
                    </h2>
                </Link>
                <UserButton />

                <Button className='block md:hidden lg:hidden mr-2 md:mr-0 lg:mr-0 shadow-xl'><Menu onClick={toggleSideNav} /></Button>
            </div>
        </div>
    )
}

export default Header
// text white px-2