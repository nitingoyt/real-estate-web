import React, { useState } from "react";
import { pageContent } from "../assets/pageContent";
import { Menu, X } from "lucide-react"; // icons for mobile menu

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-transparent max-w-[1202px] mx-auto flex items-center justify-between py-6">
      {/* Logo */}
      <div className="text-left">
        <p className="text-white font-medium text-[18px]">
          {pageContent.navbar.logo.title}
        </p>
        <h2 className="text-[#0a72ad] font-medium text-[24px]">
          {pageContent.navbar.logo.highlight}
        </h2>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex  gap-12 text-gray-400">
        {pageContent.navbar.menuItems.map((item, index) => (
          <p
            key={index}
            className="text-[18px] font-medium cursor-pointer hover:text-white"
          >
            {item}
          </p>
        ))}
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-white"

        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full  bg-[#0a0a0a] flex flex-col items-center gap-6 py-6 md:hidden">
          {pageContent.navbar.menuItems.map((item, index) => (
            <p
              key={index}
              className="text-[18px] font-medium text-gray-300 cursor-pointer hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </p>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
