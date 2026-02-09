import Image from "next/image";
import React from "react";
import { FaRightLong } from "react-icons/fa6";

const BlogData = [
  {
    id: 1,
    name: "Accessorize Like a Pro",
    img: "/img/ip17.png",
    date: "10th January 2024",
  },
  {
    id: 2,
    name: "10 Timeless Wardrobe Staples",
    img: "/img/garderop.png",
    date: "3rd February 2024",
  },
  {
    id: 3,
    name: "The Art of Sustainable Fashion",
    img: "/img/sharf.png",
    date: "1st March 2024",
  },
];

const Blogs = () => {
  return (
    <section>
      <div className="container max-w-[1334px] mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-bold text-[32px] md:text-[42px] text-gray-900">
            Our Blogs
          </h2>

          <button className="flex items-center gap-2 text-[#D75300] font-semibold hover:gap-4 transition-all duration-300 group">
            <span>Show More</span>
            <FaRightLong className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BlogData.map((blog) => (
            <div key={blog.id} className="group cursor-pointer">
              <div className="relative w-full h-[250px] rounded-[24px] overflow-hidden mb-6 bg-gray-100">
                <Image
                  src={blog.img}
                  alt={blog.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-[#D75300] transition-colors line-clamp-2">
                {blog.name}
              </h3>

              <div className="flex items-center justify-between border-t border-dashed border-gray-300 pt-4">
                <span className="text-gray-500 font-medium">
                  {blog.date}
                </span>

                <button className="flex items-center gap-2 text-gray-400 group-hover:text-gray-900 font-semibold transition-colors">
                  Read More <FaRightLong size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;
