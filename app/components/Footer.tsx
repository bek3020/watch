import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-white py-12 border-t border-gray-100">
      <div className="max-w-[1334px] mx-auto px-4 flex flex-col md:flex-row justify-between items-start">
        <div className="flex flex-col space-y-8">
          <div>
            <img src="/img/logo.png" alt="Shopverse" className="h-8 w-auto" />
          </div>

          <p className="text-gray-600 text-sm">
            @ 2024 Shopverse. All Rights Reserved
          </p>

          <div className="flex space-x-4">
            <a
              href="#"
              className="p-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
            >
              <FaFacebookF className="text-black text-lg" />
            </a>
            <a
              href="#"
              className="p-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
            >
              <FaInstagram className="text-black text-lg" />
            </a>
            <a
              href="#"
              className="p-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
            >
              <FaTwitter className="text-black text-lg" />
            </a>
          </div>
        </div>
        <div className="flex space-x-24 mt-10 md:mt-0">
          <div>
            <h4 className="font-bold text-lg mb-4">Download</h4>
            <ul className="space-y-3 text-gray-600 text-base">
              <li>
                <a href="#" className="hover:text-black transition-colors">
                  Windows
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition-colors">
                  Mac OS
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition-colors">
                  Android
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition-colors">
                  iOS
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Resources</h4>
            <ul className="space-y-3 text-gray-600 text-base">
              <li>
                <a href="#" className="hover:text-black transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition-colors">
                  Shop
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition-colors">
                  Categories
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition-colors">
                  Help
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
