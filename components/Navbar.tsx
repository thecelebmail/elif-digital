"use client";

import Image from 'next/image'

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Pricing", href: "#pricing" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/5 border-b border-white/10">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <Image
          src="/logo.png"
          width={100}
          height={50}
          alt="web-design"
          />
      

        {/* Menu */}
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-300">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="hover:text-white transition"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#book"
          className="bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition"
        >
          Book Call
        </a>

      </div>
    </nav>
  );
}