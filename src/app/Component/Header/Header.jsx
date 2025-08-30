"use client"; // If using Next.js 13+ with app directory

import { useState } from "react";
import { X, Menu } from "lucide-react"; // optional: icon library

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md  top-0 left-0 right-0 z-50 p-4 ">
      <div className="flex justify-between items-center px-4 py-3 md:px-8">
        <div className="text-xl font-bold text-green-700">Atharva Wagh</div>

        {/* Mobile Toggle Button */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <a className="text-green-700" href="#about">
            About
          </a>
          <a className="text-green-700" href="#skills">
            Skills
          </a>
          <a className="text-green-700" href="#experiance">
            Experience
          </a>
          {/* <a className="text-green-700" href="#testimonial">
            Testimonial
          </a> */}
          <a className="text-green-700" href="#projects">
            Projects
          </a>
          <a className="text-green-700" href="#contact">
            Contact
          </a>
        </nav>
      </div>

      {/* Mobile Sliding Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-40 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
      >
        <div className="flex flex-col px-6 pt-20 space-y-6 text-gray-800 text-lg font-medium">
          <div>
            <button
              className="absolute top-4 right-4 text-gray-700 focus:outline-none"
              onClick={() => setIsOpen(false)}
            >
              <X size={28} />
            </button>
          </div>
          <a href="#" onClick={() => setIsOpen(false)}>
            About
          </a>
          <a href="#" onClick={() => setIsOpen(false)}>
            Skills
          </a>
          <a href="#" onClick={() => setIsOpen(false)}>
            Experiance
          </a>
          <a href="#" onClick={() => setIsOpen(false)}>
            Testimonial
          </a>
          <a href="#" onClick={() => setIsOpen(false)}>
            Project
          </a>
          <a href="#" onClick={() => setIsOpen(false)}>
            Contact
          </a>
        </div>
      </div>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </header>
  );
}
