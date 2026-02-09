import Image from "next/image";
import React from "react";
import { FaStar } from "react-icons/fa";
import { FaRightLong } from "react-icons/fa6";

const productsData = [
  {
    id: 1,
    name: "Magnetic Case for iPhone 15",
    img: "/img/iphone2.png",
    rating: 5,
    currentPrice: 13.49,
    oldPrice: 18.99,
  },
  {
    id: 2,
    name: "UCOMX Nano 3 in 1",
    img: "/img/kuller.png",
    rating: 5,
    currentPrice: 249.0,
    oldPrice: 299.0,
  },
  {
    id: 3,
    name: "NB Fresh Foam",
    img: "/img/krasofka.png",
    rating: 4,
    currentPrice: 399.0,
    oldPrice: 449.0,
  },
  {
    id: 4,
    name: "Bose QuietComfort",
    img: "/img/noushnik2.png",
    rating: 5,
    currentPrice: 999.0,
    oldPrice: 1199.0,
  },
  {
    id: 5,
    name: "BUGANI BT Speaker ",
    img: "/img/kalonka2.png",
    rating: 5,
    currentPrice: 999.0,
    oldPrice: 1199.0,
  },
  {
    id: 6,
    name: " Galaxy Tab A9+",
    img: "/img/ipad.png",
    rating: 5,
    currentPrice: 999.0,
    oldPrice: 1199.0,
  },
  {
    id: 7,
    name: "Acer Aspire 1",
    img: "/img/acer.png",
    rating: 4,
    currentPrice: 150.0,
    oldPrice: 200.0,
  },
  {
    id: 8,
    name: "Redragon M810",
    img: "/img/mishka.png",
    rating: 5,
    currentPrice: 85.0,
    oldPrice: 100.0,
  },
];

const Products = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1334px] mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-bold text-[32px] md:text-[42px] text-gray-900 leading-tight">
            Popular Products
          </h2>
          <button className="flex items-center gap-2 text-[#D75300] font-semibold hover:gap-4 transition-all duration-300 cursor-pointer group">
            <span>Show More</span>
            <FaRightLong className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 mb-[100px] sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {productsData.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col bg-white rounded-[30px] p-4 border border-transparent hover:border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative w-full aspect-square bg-[#F5F5F7] rounded-[24px] overflow-hidden mb-4">
                <Image
                  src={item.img}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-contain p-6 transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="flex flex-col flex-grow px-2">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={
                        i < item.rating ? "text-yellow-400" : "text-gray-200"
                      }
                      size={14}
                    />
                  ))}
                </div>

                <h3 className="font-semibold text-lg text-gray-800 mb-2 line-clamp-1 group-hover:text-[#D75300] transition-colors">
                  {item.name || "Unnamed Product"}
                </h3>

                <div className="flex items-center gap-3">
                  <p className="text-[#D75300] font-bold text-xl">
                    ${item.currentPrice.toFixed(2)}
                  </p>
                  <p className="text-gray-400 line-through text-sm">
                    ${item.oldPrice.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row w-full min-h-[400px] p-8 md:p-[60px] lg:p-[90px] bg-[#F8F8F8] rounded-[28px] items-center justify-between overflow-hidden">
          <div className="backround_img2 max-w-xl text-center md:text-left mb-8 md:mb-0">
            <p className="text-[#000] uppercase tracking-widest font-semibold mb-2 text-sm">
              Galaxy sale is live now
            </p>
            <h1 className="text-black text-4xl md:text-6xl font-bold mb-4">
              Galaxy S24 | S24+
            </h1>
            <p className="text-gray-400 text-lg">
              Get up to $1,000 in trade-in credit from participating carriers.
              <span className="block mt-2 text-sm opacity-70 font-light">
                Terms apply.
              </span>
            </p>
          </div>

          <div className="absolute right-3.5  w-full  md:w-1/2 h-[200px]mt-[170px]  md:h-[550px]  ">
            <Image
              src="/img/s25.png"
              alt="Galaxy S24"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
