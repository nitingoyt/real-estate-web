import React, { useState } from "react";
import { pageContent } from "../assets/pageContent";
import { Menu, X } from "lucide-react"; // icons for mobile menu

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-transparent max-w-[1202px] mx-auto flex items-center justify-between py-4 md:py-6 lg:py-8 px-4 lg:px-0 top-0 z-50 absolute inset-x-0">
      <div className="text-left ">
        <p className="text-white font-medium text-[18px]">
          {pageContent.navbar.logo.title}
        </p>
        <h2 className="text-[#0a72ad] font-medium text-[24px]">
          {pageContent.navbar.logo.highlight}
        </h2>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-6 md:gap-8 lg:gap-12 text-gray-400">
        {pageContent.navbar.menuItems.map((item, index) => (
          <p
            key={index}
            className="text-[18px] font-medium cursor-pointer hover:text-white"
          >
            {item}
          </p>
        ))}
      </div>

      {!isOpen && (
        <button
          className="md:hidden text-white z-50"
          onClick={() => setIsOpen(true)}
        >
          <Menu size={28} />
        </button>
      )}

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 bg-[#0a0a0a] flex flex-col items-center justify-center gap-8 z-50">
          <button
            className="absolute top-8 right-4 text-white"
            onClick={() => setIsOpen(false)}
          >
            <X size={28} />
          </button>

          <div className="text-center">
            <p className="text-white font-medium text-[26px]">
              {pageContent.navbar.logo.title}
            </p>
            <h2 className="text-[#0a72ad] font-medium text-[24px]">
              {pageContent.navbar.logo.highlight}
            </h2>
          </div>

          {/* Menu Items */}
          {pageContent.navbar.menuItems.map((item, index) => (
            <p
              key={index}
              className="text-[22px] font-medium text-gray-300 "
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
