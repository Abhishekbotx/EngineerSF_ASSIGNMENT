'use client'

import { useState, useEffect, useRef } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = 'unset'
    }
  }, [isMenuOpen])

  // Close menu when navigation item is clicked
  const handleNavClick = () => {
    setIsMenuOpen(false)
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="bg-white fixed w-full z-1000">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex justify-between items-start">
          <div className="flex flex-col">
            <h1 className="text-[1.6rem] text-black font-semibold mb-2">EnginerSF</h1>
            <p className="text-[#00000080] text-[1.05rem] lg:text-[1.15rem]">Our Team helps startups with growth.</p>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-6 text-[#000000B2]">
            <a href="#teams" className="hover:text-gray-300 transition">
              Careers
            </a>
            <a href="#writing" className="hover:text-gray-300 transition">
              Writing
            </a>
            <a href="#testimonials" className="hover:text-gray-300 transition">
              Testimonials
            </a>
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
            />
            <span
              className={`block w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}
            />
            <span
              className={`block w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        ref={menuRef}
        className={`fixed top-0  right-0 h-fit w-[calc(100%-2rem)] m-4  rounded-md  bg-black shadow-[0_0_12px_0px_#1c1204]
 transform transition-transform duration-300 ease-in-out z-999 md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-[calc(100%+2rem)]'
          }`}
      >
        <div className="flex flex-col p-4 m-4">
          <div>
            <h1 className="text-[1.6rem] text-white  md:text-black  font-semibold mb-2">EnginerSF</h1>
          </div>
          <div className="flex absolute top-8 right-6">

            <button
              onClick={() => setIsMenuOpen(false)}
              className="w-8 h-8 p-1  border-white border-2 rounded-[50%] flex items-center justify-center focus:outline-none transition-transform hover:scale-110"
              aria-label="Close menu"
            >
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col pt-6 gap-2 text-white  md:text-black  ">
            <a
              href="#teams"
              onClick={handleNavClick}
              className="hover:text-gray-300 transition text-lg py-2"
            >
              Careers
            </a>
            <a
              href="#writing"
              onClick={handleNavClick}
              className="hover:text-gray-300 transition text-lg py-2"
            >
              Writing
            </a>
            <a
              href="#testimonials"
              onClick={handleNavClick}
              className="hover:text-gray-300 transition text-lg py-2"
            >
              Testimonials
            </a>
          </nav>
        </div>
      </div>

      {/* Backdrop */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black-100/20 backdrop-blur-sm z-998 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </header>
  )
}

