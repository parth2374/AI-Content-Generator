'use client'

import { UserProfile } from '@clerk/nextjs'
import React from 'react'

const Setting = () => {
  return (
	<div>
		<div className='block md:hidden lg:block ms-4 md:ms-0 lg:ms-28'>
			<div className='flex items-center justify-center h-full mt-8 md:mt-8 lg:mt-8 mb-8 md:mb-0 lg:mb-8'>
			  <div className='w-full'>
			    <UserProfile />
			 </div>
			</div>
		</div>
		
		<div className='hidden md:block lg:hidden'>
			<div className='flex items-center justify-center h-full mt-8 md:mt-8 lg:mt-8 mb-8 md:mb-0 lg:mb-8'>
		      <div className='w-full max-w-md overflow-x-auto'>
		        <div className='min-w-[640px]'> {/* Adjust this min-width based on your UserProfile's minimum width */}
		          <UserProfile />
		        </div>
		      </div>
		    </div>
		</div>
	</div>
  )
}

export default Setting