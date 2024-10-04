'use client'

import React from 'react'
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Import the toast styles

const Billing = () => {

  const proPlan = () => {
	toast("Payment integration is not done yet. Please wait for the updates!")
  }

  const OngoingPlan = () => {
	toast.info("This plan is already activated!")
  }

  return (
	<div>
	<ToastContainer />
	<div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
	  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-center md:gap-8">
	    <div
	      className="rounded-2xl bg-white border border-indigo-600 p-6 shadow-xl ring-1 ring-indigo-600 sm:order-last sm:px-8 lg:p-12"
	    >
	      <div className="text-center">
	        <h2 className="text-lg font-medium text-gray-900">
	          Pro
	          <span className="sr-only">Plan</span>
	        </h2>

	        <p className="mt-2 sm:mt-4">
	          <strong className="text-3xl font-bold text-gray-900 sm:text-4xl"> 9.99$ </strong>

	          <span className="text-sm font-medium text-gray-700">/month</span>
	        </p>
	      </div>

	      <ul className="mt-6 space-y-2">
	        <li className="flex items-center gap-1">
	          <svg
	            xmlns="http://www.w3.org/2000/svg"
	            fill="none"
	            viewBox="0 0 24 24"
	            strokeWidth="1.5"
	            stroke="currentColor"
	            className="size-5 text-indigo-700"
	          >
	            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
	          </svg>

	          <span className="text-gray-700"> 100000 words/month </span>
	        </li>

	        <li className="flex items-center gap-1">
	          <svg
	            xmlns="http://www.w3.org/2000/svg"
	            fill="none"
	            viewBox="0 0 24 24"
	            strokeWidth="1.5"
	            stroke="currentColor"
	            className="size-5 text-indigo-700"
	          >
	            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
	          </svg>

	          <span className="text-gray-700"> Upto 5GB storage of your data </span>
	        </li>

	        <li className="flex items-center gap-1">
	          <svg
	            xmlns="http://www.w3.org/2000/svg"
	            fill="none"
	            viewBox="0 0 24 24"
	            strokeWidth="1.5"
	            stroke="currentColor"
	            className="size-5 text-indigo-700"
	          >
	            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
	          </svg>

	          <span className="text-gray-700"> Email support </span>
	        </li>

	        <li className="flex items-center gap-1">
	          <svg
	            xmlns="http://www.w3.org/2000/svg"
	            fill="none"
	            viewBox="0 0 24 24"
	            strokeWidth="1.5"
	            stroke="currentColor"
	            className="size-5 text-indigo-700"
	          >
	            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
	          </svg>

	          <span className="text-gray-700"> 50+ Content Templates </span>
	        </li>

	        <li className="flex items-center gap-1">
	          <svg
	            xmlns="http://www.w3.org/2000/svg"
	            fill="none"
	            viewBox="0 0 24 24"
	            strokeWidth="1.5"
	            stroke="currentColor"
	            className="size-5 text-indigo-700"
	          >
	            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
	          </svg>

	          <span className="text-gray-700"> Phone support </span>
	        </li>

	        <li className="flex items-center gap-1">
	          <svg
	            xmlns="http://www.w3.org/2000/svg"
	            fill="none"
	            viewBox="0 0 24 24"
	            strokeWidth="1.5"
	            stroke="currentColor"
	            className="size-5 text-indigo-700"
	          >
	            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
	          </svg>

	          <span className="text-gray-700"> 1 Year of History </span>
	        </li>
	      </ul>

	      <a
	        onClick={proPlan}
	        className="mt-8 block rounded-full border border-indigo-600 bg-indigo-600 px-12 py-3 text-center text-sm font-medium text-white hover:bg-indigo-700 hover:ring-1 hover:ring-indigo-700 focus:outline-none focus:ring active:text-indigo-500"
	      >
	        Get Started
	      </a>
	    </div>

	    <div className="rounded-2xl border bg-white border-gray-200 p-6 shadow-xl sm:px-8 lg:p-12">
	      <div className="text-center">
	        <h2 className="text-lg font-medium text-gray-900">
	          Starter
	          <span className="sr-only">Plan</span>
	        </h2>

	        <p className="mt-2 sm:mt-4">
	          <strong className="text-3xl font-bold text-gray-900 sm:text-4xl"> 0$ </strong>

	          <span className="text-sm font-medium text-gray-700">/month</span>
	        </p>
	      </div>

	      <ul className="mt-6 space-y-2">
	        <li className="flex items-center gap-1">
	          <svg
	            xmlns="http://www.w3.org/2000/svg"
	            fill="none"
	            viewBox="0 0 24 24"
	            strokeWidth="1.5"
	            stroke="currentColor"
	            className="size-5 text-indigo-700"
	          >
	            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
	          </svg>

	          <span className="text-gray-700"> 10000 words </span>
	        </li>

	        <li className="flex items-center gap-1">
	          <svg
	            xmlns="http://www.w3.org/2000/svg"
	            fill="none"
	            viewBox="0 0 24 24"
	            strokeWidth="1.5"
	            stroke="currentColor"
	            className="size-5 text-indigo-700"
	          >
	            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
	          </svg>

	          <span className="text-gray-700"> Upto 2GB storage of your data </span>
	        </li>

	        <li className="flex items-center gap-1">
	          <svg
	            xmlns="http://www.w3.org/2000/svg"
	            fill="none"
	            viewBox="0 0 24 24"
	            strokeWidth="1.5"
	            stroke="currentColor"
	            className="size-5 text-indigo-700"
	          >
	            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
	          </svg>

	          <span className="text-gray-700"> 50+ Content Templates </span>
	        </li>

	        <li className="flex items-center gap-1">
	          <svg
	            xmlns="http://www.w3.org/2000/svg"
	            fill="none"
	            viewBox="0 0 24 24"
	            strokeWidth="1.5"
	            stroke="currentColor"
	            className="size-5 text-indigo-700"
	          >
	            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
	          </svg>

	          <span className="text-gray-700"> 1 Month of History </span>
	        </li>
	      </ul>

	      <a
	        onClick={OngoingPlan}
	        className="mt-8 block rounded-full border border-indigo-600 bg-white px-12 py-3 text-center text-sm font-medium text-indigo-600 hover:ring-1 hover:ring-indigo-600 focus:outline-none focus:ring active:text-indigo-500"
	      >
	        Ongoing Plan...
	      </a>
	    </div>
	  </div>
	</div>
	</div>
  )
}

export default Billing
