'use client'
import {useState} from 'react'
import Button from '../ui/Button'

 
 export default function BookCallSection() {
   return (
     <>
       <div className="py-12 my-6 lg:my-10 lg:py-20 text-center  border border-l-0 border-r-0 border-[#0000001A]">
         <Button
           text="Book a Call With Us"
           bgColor="bg-black"
           textColor="text-white"
           hoverBgColor="hover:bg-gray-200"
           hoverTextColor="hover:text-black"
           padding="px-5 py-[14px]"
           fontSize="text-[1.15rem]"
           fontWeight="font-semibold"
           borderRadius="rounded-[16px]"
           border="border-none"
           borderColor="hover:border-gray-200"
           width="inline-block"
           target="_blank"
           href='https://cal.so/kumar'
         />
       </div>
     </>
   )
 }

