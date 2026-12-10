'use client'

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [adventureOpen, setAdventureOpen] = useState(false);

  const adventures = [
    { name: "Grand Island", href: "/grand-island" },
    { name: "Dudhsagar Waterfall", href: "/dudhsagar" },
    { name: "Dinner Cruise Party", href: "/dinner-cruise-party" },
    { name: "Adventure Water Sports", href: "/adventure-water-sports" },
  ];

  return (
    <div className="fixed w-full z-50 bg-white/95 backdrop-blur-md border-b border-white/30">

      <div className="max-w-7xl mx-auto px-4">

        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 min-w-0">
            <Image
              src="/logo.png"
              alt="Goa Sports Adventure"
                width={60}
  height={30}
              priority
              className="mix-blend-multiply"
            />

            <span className="font-bold text-gray-800 text-lg">
              Goa Sports Adventure
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">

            <Link href="/" className="font-medium text-gray-700 hover:text-[#2085b5]">
              Home
            </Link>

            {/* Adventures Dropdown */}
            <div
              className="relative"
 onClick={() => setAdventureOpen(!adventureOpen)}
            >
              <button className="font-medium text-gray-700 hover:text-[#2085b5] flex items-center gap-1 cursor-pointer">
                Adventures
                <span>▼</span>
              </button>

              {adventureOpen && (
                <div className="absolute top-8 left-0 bg-white shadow-lg rounded-lg w-56 border">

                  {adventures.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="block px-5 py-3 hover:bg-gray-50 text-gray-700"
                    >
                      {item.name}
                    </Link>
                  ))}

                </div>
              )}
            </div>

            <Link href="/about" className="font-medium text-gray-700 hover:text-[#2085b5]">
              About
            </Link>

            <Link href="/contact" className="font-medium text-gray-700 hover:text-[#2085b5]">
              Contact
            </Link>

<Link href="/blog" className="font-medium text-gray-700 hover:text-[#2085b5]">
              Blog
            </Link>

            <Link href="/privacy" className="font-medium text-gray-700 hover:text-[#2085b5]">
              Privacy Policy
            </Link>
            <Link href="/refund" className="font-medium text-gray-700 hover:text-[#2085b5]">
              Refund Policy
            </Link>
            {/* <Link href="/terms" className="font-medium text-gray-700 hover:text-[#2085b5]">
              Terms & Conditions
            </Link> */}
            <a
  href="tel:+917678464517"
  className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#2085b5] px-5 py-2.5 text-md font-semibold text-white shadow-md transition hover:bg-[#186a91] hover:shadow-lg"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" />
  </svg>
   +91 76784 64517
</a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor">
              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>

        </div>
      </div>

  
{/* Mobile Menu */}
{/* Mobile Menu */}
{mobileOpen && (
  <div
    className="fixed top-20 left-0 w-full h-[calc(100vh-80px)] z-[60] md:hidden"
    onClick={() => setMobileOpen(false)}
  >
    {/* Menu Content */}
    <div
      className="bg-white px-6 py-6 space-y-4 h-full"
      onClick={(e) => e.stopPropagation()}
    >
      <Link href="/" className="block font-medium"
        onClick={()=>setMobileOpen(false)}>
        Home
      </Link>

      <div>
        <p className="font-semibold">Adventures</p>

        <div className="ml-3 mt-2 space-y-2">
          {adventures.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block text-gray-700"
              onClick={()=>setMobileOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>

      <Link href="/about" className="block font-medium"
        onClick={()=>setMobileOpen(false)}>
        About
      </Link>

      <Link href="/contact/" className="block font-medium"
        onClick={()=>setMobileOpen(false)}>
        Contact
      </Link>


<Link href="/blog/" className="block font-medium"
        onClick={()=>setMobileOpen(false)}>
        Blog
      </Link>


      <Link href="/privacy" className="block font-medium"
        onClick={()=>setMobileOpen(false)}>
        Privacy Policy
      </Link>

      <Link href="/refund" className="block font-medium"
        onClick={()=>setMobileOpen(false)}>
        Refund Policy
      </Link>

      <Link href="/terms" className="block font-medium"
        onClick={()=>setMobileOpen(false)}>
        Terms & Conditions
      </Link>
    </div>
  </div>
)}
    </div>
  );
}