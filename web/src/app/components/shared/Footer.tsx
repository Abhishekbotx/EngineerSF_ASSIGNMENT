'use client'

import {useState} from 'react'
import Button from '../ui/Button'

export default function Footer() {
  return (
    <>
      <footer className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
            <div className="flex flex-col gap-2 w-full">
              <div className="flex flex-col md:flex-row  md:justify-center mditems-center md:items-center gap-4 md:gap-16 lg:gap-24">
                <div className='flex flex-col items-center md:items-start w-full md:w-fit'>
                  <h2 className="text-[1.65rem] font-semibold">EnginerSF</h2>
                  <p className="text-gray-300 text-[1.1rem]">Our Team helps startups with growth.</p>
                  <p className="text-gray-400 text-sm mt-4">© 2025 EnginerSF. All Rights Reserved.</p>
                </div>

                <Button
                  text="Book a Call With Us"
                  bgColor="bg-white"
                  textColor="text-black"
                  hoverBgColor="hover:bg-gray-200"
                  hoverTextColor="hover:text-black"
                  padding="px-[1.25rem] py-[0.75rem]"
                  fontSize="text-[1rem]"
                  fontWeight="font-medium"
                  borderRadius="rounded-[1rem]"
                  border="border-none"
                  borderColor="border-transparent"
                  width="inline-block"
                  textAlign="text-center"
                  target="_blank"
                  href='https://cal.so/kumar'
                  
                />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

