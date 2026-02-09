"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaHeart, FaSearch, FaBars, FaTimes } from "react-icons/fa";
import { FaShop } from "react-icons/fa6";

const Header = () => {
  const [searchValue, setSearchValue] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Mobil menyu holati

  const handleSearch = () => {
    alert(`Searching: ${searchValue}`);
  };

  return (
    <header className="w-full h-16 bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-[1334px] mx-auto px-4 h-full flex items-center justify-between gap-4">
        <button
          className="md:hidden text-2xl text-black"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className="flex-shrink-0">
          <Image src="/img/logo.png" alt="logo" width={120} height={40} />
        </div>

        <nav className="hidden md:flex gap-6 text-[#000000]">
          <a
            className="font-normal text-[18px] lg:text-[23.11px] leading-[100%] hover:text-orange-600 transition-colors"
            href="#about"
          >
            About
          </a>
          <a
            className="font-normal text-[18px] lg:text-[23.11px] leading-[100%] hover:text-orange-600 transition-colors"
            href="#shop"
          >
            Shop
          </a>
          <a
            className="font-normal text-[18px] lg:text-[23.11px] leading-[100%] hover:text-orange-600 transition-colors"
            href="#categories"
          >
            Categories
          </a>
          <a
            className="font-normal text-[18px] lg:text-[23.11px] leading-[100%] hover:text-orange-600 transition-colors"
            href="#help"
          >
            Help
          </a>
        </nav>

        <div className="flex items-center gap-2 md:gap-4 flex-1 justify-end">
          <div className="flex items-center gap-1 bg-[#D9D9D9] p-1 rounded-2xl w-full max-w-[150px] md:max-w-[250px]">
            <button
              onClick={handleSearch}
              className="text-xl md:text-2xl text-[#000]"
            >
              <FaSearch />
            </button>
            <input
              type="search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search..."
              className="px-1 md:px-2 py-1 rounded text-[#000] bg-transparent outline-none w-full text-sm"
            />
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <a
              href="#"
              className="text-[#bab8b8] hover:text-red-500 transition-colors"
            >
              <FaHeart className="text-xl md:text-2xl" />
            </a>
            <a
              href="#"
              className="text-[#bab8b8] hover:text-black transition-colors"
            >
              <FaShop className="text-xl md:text-2xl" />
            </a>
          </div>
        </div>
      </div>

      <div
        className={`
        absolute top-16 left-0 w-full bg-white border-b shadow-lg transition-all duration-300 md:hidden
        ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}
      `}
      >
        <nav className="flex flex-col items-center py-6 gap-4 text-black">
          <a
            onClick={() => setIsMenuOpen(false)}
            className="text-xl font-medium"
            href="#about"
          >
            About
          </a>
          <a
            onClick={() => setIsMenuOpen(false)}
            className="text-xl font-medium"
            href="#shop"
          >
            Shop
          </a>
          <a
            onClick={() => setIsMenuOpen(false)}
            className="text-xl font-medium"
            href="#categories"
          >
            Categories
          </a>
          <a
            onClick={() => setIsMenuOpen(false)}
            className="text-xl font-medium"
            href="#help"
          >
            Help
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
