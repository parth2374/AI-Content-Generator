'use client'

import React, { useState } from 'react';
import SideNav from './_components/SideNav';
import Header from './_components/Header';
import { TotalUsageContext } from '../(context)/TotalUsageContext';
import { UpdateCreditUsageContext } from '../(context)/UpdateCreditUsageContext';

const Layout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);
  const [totalUsage, setTotalUsage] = useState<Number>(0);
  const [updateCreditUsage, setUpdateCreditUsage] = useState<any>()

  const toggleSideNav = () => {
    setIsSideNavOpen(!isSideNavOpen);
  };

  const closeSideNav = () => {
    setIsSideNavOpen(false);
  };

  // Prevent horizontal scrolling when sidenav is open
  React.useEffect(() => {
    if (isSideNavOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto'; // Cleanup on unmount
    };
  }, [isSideNavOpen]);

  return (
    <TotalUsageContext.Provider value={{totalUsage, setTotalUsage}}>
      <UpdateCreditUsageContext.Provider value={{ updateCreditUsage, setUpdateCreditUsage }}>
        <div className="">
          {/* Sidenav for medium and larger screens */}
          <div className="w-screen md:w-64 hidden md:block fixed">
            <SideNav closeSideNav={closeSideNav} />
          </div>

          {/* Sidenav for small screens */}
          <div className={`fixed md:hidden bg-white transition-transform ${isSideNavOpen ? 'translate-x-0' : '-translate-x-full'} h-screen w-screen shadow-lg z-50`} style={{ top: '64px' }}>
            <SideNav closeSideNav={closeSideNav} />
          </div>

          <div className={`md:ml-64 ${isSideNavOpen ? '' : ''}`}>
            <Header toggleSideNav={toggleSideNav} />
            {children}
          </div>
        </div>
      </UpdateCreditUsageContext.Provider>
    </TotalUsageContext.Provider>
  );
};

export default Layout;
