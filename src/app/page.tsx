"use client";

import Image from "next/image";
import { FaStar, FaRegEye, FaRegHeart, FaShoppingCart } from "react-icons/fa";

export default function Home() {
  return (
    <div className="w-full font-sans bg-white">
      {/* MAIN CONTENT */}
      <div className="w-full px-4 md:px-16 lg:px-28 py-10">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-6">
          Home <span className="mx-2">/</span> Shop
        </div>

        {/* Product Details Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
          {/* Left Product Image */}
          <div className="flex flex-col gap-4">
            <div className="w-full h-[500px] bg-gray-200 relative">
              <Image src="/placeholder-main.jpg" alt="Product" fill className="object-cover" />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="h-24 bg-gray-300 relative">
                <Image src="/placeholder-thumb1.jpg" alt="" fill className="object-cover" />
              </div>
              <div className="h-24 bg-gray-300 relative">
                <Image src="/placeholder-thumb2.jpg" alt="" fill className="object-cover" />
              </div>
              <div className="h-24 bg-gray-300 relative">
                <Image src="/placeholder-thumb3.jpg" alt="" fill className="object-cover" />
              </div>
            </div>
          </div>

          {/* Right Product Info */}
          <div className="flex flex-col gap-3">
            <h1 className="text-2xl font-bold text-gray-900">Floating Phone</h1>

            <div className="flex items-center gap-2 text-yellow-400 text-sm">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              <span className="text-gray-500 ml-1">10 Reviews</span>
            </div>

            <div className="text-[28px] font-bold text-gray-900">$1,139.33</div>

            <p className="text-sm">Availability : <span className="text-blue-600 font-semibold">In Stock</span></p>

            <p className="text-gray-500 text-sm leading-6">
              Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.
              RELIT official consequent door ENIM RELIT Mollie. Excitation venial
              consequat sent nostrum met.
            </p>

            <div className="w-full h-[1px] bg-gray-200 my-2"></div>

            {/* Colors */}
            <div className="flex items-center gap-3 my-2">
              <div className="w-5 h-5 rounded-full bg-blue-600"></div>
              <div className="w-5 h-5 rounded-full bg-green-600"></div>
              <div className="w-5 h-5 rounded-full bg-orange-600"></div>
              <div className="w-5 h-5 rounded-full bg-black"></div>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-4 mt-4">
              <button className="px-6 py-2 bg-[#209B54] text-white rounded-md text-sm font-medium">
                Select Options
              </button>
              <button className="p-2 border border-gray-300 rounded-md"><FaRegHeart /></button>
              <button className="p-2 border border-gray-300 rounded-md"><FaShoppingCart /></button>
              <button className="p-2 border border-gray-300 rounded-md"><FaRegEye /></button>
            </div>
          </div>
        </div>

        {/* BESTSELLER PRODUCTS */}
        <div className="text-center">
          <h2 className="text-[#252B42] font-bold text-2xl tracking-[0.1px] mb-2 inline-block">
            BESTSELLER PRODUCTS
          </h2>
          <Image
            src="/Rectangle 1.svg"
            alt="underline"
            width={1042}
            height={2}
            className="mx-auto"
          />
        </div>

        <div className="mx-auto mb-24" style={{ width: "1049px" }}>
          <div
            className="grid"
            style={{
              gridTemplateColumns: "repeat(4, 239px)",
              columnGap: "30px",
              rowGap: "30px",
            }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col items-center border border-gray-200 rounded-sm p-3"
                style={{ width: "239px", height: "442px", opacity: 1 }}
              >
                <div className="w-full h-48 bg-gray-200 relative mb-3">
                  <Image src={`/placeholder-product-${i + 1}.jpg`} alt="" fill className="object-cover" />
                </div>

                <h3 className="font-montserrat font-bold text-base leading-6 tracking-[0.1px]">Graphic Design</h3>
                <p className="text-gray-500 text-sm">English Department</p>
                <p className="text-sm">
                  <span className="line-through mr-2 text-gray-400">$16.48</span>
                  <span className="text-green-600 font-bold">$6.48</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
