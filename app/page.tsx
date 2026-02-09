import Image from "next/image";
import React from "react";
import Categories from "./page/Categories";
import Products from "./page/Products";
import Blogs from "./page/Blogs";

const Home = () => {
  return (
    <>
      <section className="hero py-10">
        <div className="max-w-[1334px] mx-auto px-4">
          <div className="backround_img w-full min-h-[500px] rounded-[40px] bg-cover bg-center bg-no-repeat shadow-xl overflow-hidden relative">
            <div className="flex flex-col md:flex-row items-center justify-between h-full w-full p-8 md:pl-20 md:py-0 md:pr-0 bg-black/10">
              <div className="flex flex-col max-w-xl text-white space-y-6 py-10">
                <p className="text-lg md:text-xl font-medium tracking-wide opacity-90 uppercase">
                  Sale up to 20% off
                </p>

                <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
                  Apple Watch <br /> Ultra 2
                </h2>

                <p className="text-base md:text-lg opacity-80 leading-relaxed max-w-md">
                  The most rugged and capable Apple Watch pushes the limits
                  again. Featuring the all-new S9 SiP.
                </p>

                <div className="flex items-center gap-4 pt-4">
                  <button className="bg-[#D75300] text-white px-10 py-3 rounded-xl font-semibold hover:bg-[#a4470d] transition-all">
                    Shop Now
                  </button>
                  <button className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-10 py-3 rounded-xl font-semibold hover:bg-white/30 transition-all">
                    Learn More
                  </button>
                </div>
              </div>
              <div className="relative flex items-end self-end mt-10 md:mt-0">
                <div className="flex items-end -space-x-10">
                  <Image
                    src="/img/bakcround_1.png"
                    alt="Apple Watch Front"
                    width={450}
                    height={500}
                    className="object-contain translate-y-6"
                    priority
                  />
                  <Image
                    src="/img/bakcround_2.png"
                    alt="Apple Watch Side"
                    width={250}
                    height={400}
                    className="object-contain hidden lg:block"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Categories />
      <Products />
      <Blogs />
    </>
  );
};

export default Home;
