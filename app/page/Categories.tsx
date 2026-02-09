import Image from "next/image";
import React from "react";
import { FaRightLong } from "react-icons/fa6";

const categoriesData = [
  { id: 1, name: "Mobiles", img: "/img/iphone.png" },
  { id: 2, name: "Laptops", img: "/img/leptop.png" },
  { id: 3, name: "Headphones", img: "/img/noushnik.png" },
  { id: 4, name: "Monitors & TVs", img: "/img/manitor.png" },
  { id: 5, name: "Speakers", img: "/img/kalonka.png" },
];

// Takliflar uchun ma'lumotlar
const offersData = [
  {
    id: 1,
    title: "Nike, Adidas",
    subtitle: "MIN 40% OFF",
    img: "/img/nike.png",
  },
  {
    id: 2,
    title: "PlayStation 5",
    subtitle: "MIN 25% OFF",
    img: "/img/plsteshn.png", 
  },
];

const Categories = () => {
  return (
    <section className="py-16">
      <div className="max-w-[1334px] mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-bold text-[32px] md:text-[42px] text-gray-900 leading-tight">
            Trending Categories
          </h2>
          <button className="flex items-center gap-2 text-[#D75300] font-semibold hover:gap-4 transition-all duration-300 cursor-pointer group">
            <span>Show More</span>
            <FaRightLong className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
          {categoriesData.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-full aspect-square bg-[#F5F5F7] rounded-[30px] flex items-center justify-center mb-4 overflow-hidden group-hover:shadow-md transition-all">
                <div className="relative w-4/5 h-4/5 transform group-hover:scale-110 transition-transform duration-500">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <p className="font-semibold text-[20px] md:text-[24px] text-gray-800 group-hover:text-[#D75300] transition-colors">
                {item.name}
              </p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offersData.map((offer) => (
            <div
              key={offer.id}
              className="bg-[#F5F5F7] rounded-[40px] p-8 md:p-12 flex flex-col items-center text-center relative overflow-hidden group min-h-[480px] justify-between"
            >
              <div className="z-10">
                <h3 className="text-3xl md:text-5xl font-bold text-black mb-3">
                  {offer.title}
                </h3>
                <p className="text-lg font-medium text-gray-500 tracking-widest uppercase">
                  {offer.subtitle}
                </p>
              </div>
              <div className="relative w-full h-[260px] transform group-hover:scale-105 transition-transform duration-500">
                <Image
                  src={offer.img}
                  alt={offer.title}
                  fill
                  className="object-contain"
                />
              </div>

              <button className="bg-[#D75300] text-white px-10 py-3.5 rounded-2xl font-bold text-lg shadow-lg hover:bg-[#b54600] transition-all z-20">
                Shop Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
