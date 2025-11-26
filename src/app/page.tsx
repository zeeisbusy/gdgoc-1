"use client";

import Image from "next/image";
import { FaStar, FaRegEye, FaRegHeart, FaShoppingCart, FaRegStar } from "react-icons/fa";

export default function Home() {
  return (
    <div className="w-full font-sans bg-white">

      {/* MAIN CONTENT */}
      <div className="w-full px-4 md:px-16 lg:px-28 py-10">

        {/* Breadcrumb */}
        <div className="text-sm mb-6">
          <span className="font-montserrat font-bold text-[#252B42]">Home</span>
          <Image src="/image/Vector.png" alt="separator" width={10} height={10} className="mx-2 inline-block" />
          <span className="font-montserrat font-bold text-sm leading-6 tracking-wider text-center text-[#BDBDBD]">Shop</span>
        </div>

        {/* Product Details Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">

          {/* LEFT PRODUCT IMAGE */}
          <div className="flex flex-col gap-4">
            <div className="w-full h-[500px] bg-gray-200 relative">
              <Image src="/image/mainchair.png" alt="Product" fill className="object-cover" />
            </div>

            {/* Thumbnails MEPEEET KIRI */}
            <div className="grid grid-cols-2 gap-2 w-fit justify-start">
              <div className="w-[100px] h-[75px] bg-gray-300 relative">
                <Image src="/image/greychair.jpg" alt="" fill className="object-cover" />
              </div>
              <div className="w-[100px] h-[75px] bg-gray-300 relative">
                <Image src="/image/secondchair.jpg" alt="" fill className="object-cover" />
              </div>
            </div>
          </div>

          {/* RIGHT PRODUCT INFO */}
          <div className="flex flex-col gap-3">
            <h1 className="text-2xl font-bold text-gray-900">Floating Phone</h1>

            <div className="flex items-center gap-2 text-yellow-400 text-sm">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaRegStar />
              <span className="text-gray-500 ml-1">10 Reviews</span>
            </div>

            <div className="text-[28px] font-bold text-gray-900">$1,139.33</div>

            <p className="text-sm">
              <span className="text-[#737373]">Availability :</span>
              <span className="text-[#23A6F0] font-semibold"> In Stock</span>
            </p>

            <p className="text-gray-500 text-sm leading-6">
              Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.
              RELIT official consequent door ENIM RELIT Mollie. Excitation venial
              consequat nostrum met.
            </p>

            <div className="w-full h-[1px] bg-gray-200 my-2"></div>

            {/* COLORS */}
            <div className="flex items-center gap-3 my-2">
              <div className="w-5 h-5 rounded-full bg-[#23A6F0]"></div>
              <div className="w-5 h-5 rounded-full bg-[#2DC071]"></div>
              <div className="w-5 h-5 rounded-full bg-[#E77C40]"></div>
              <div className="w-5 h-5 rounded-full bg-[#252B42]"></div>
            </div>

            {/* BUTTONS */}
            <div className="flex items-center gap-4 mt-4">
              <button className="px-6 py-2 bg-[#23A6F0] text-white rounded-md text-sm font-medium">
                Select Options
              </button>
              <button className="w-[40px] h-[40px] border border-gray-300 rounded-full flex items-center justify-center">
                <FaRegHeart className="text-black" />
              </button>
              <button className="w-[40px] h-[40px] border border-gray-300 rounded-full flex items-center justify-center">
                <FaShoppingCart className="text-black" />
              </button>
              <button className="w-[40px] h-[40px] border border-gray-300 rounded-full flex items-center justify-center">
                <FaRegEye className="text-black" />
              </button>
            </div>
          </div>

        </div>

        {/* BESTSELLER PRODUCTS */}
        <div className="mb-6">
          <h2 className="text-[#252B42] font-bold text-2xl tracking-[0.1px] mb-2 inline-block">
            BESTSELLER PRODUCTS
          </h2>
          <div className="w-[1046px] h-1 bg-gray-300 mt-2"></div>
        </div>
        <div className="mb-24">
          <div
            className="grid"
            style={{
              gridTemplateColumns: "repeat(4, 239px)",
              columnGap: "30px",
              rowGap: "30px",
            }}
          >

            {[
              { name: "Graphic Design", department: "English Department", price: "6.48", oldPrice: "16.48", image: "/image/pinkplate.jpg" },
              { name: "Graphic Design", department: "English Department", price: "6.48", oldPrice: "16.48", image: "/image/blackplate1.jpg" },
              { name: "Graphic Design", department: "English Department", price: "6.48", oldPrice: "16.48", image: "/image/whiteplate.png" },
              { name: "Graphic Design", department: "English Department", price: "6.48", oldPrice: "16.48", image: "/image/3cup.jpg" },
              { name: "Graphic Design", department: "English Department", price: "6.48", oldPrice: "16.48", image: "/image/emeraldplate.jpg" },
              { name: "Graphic Design", department: "English Department", price: "6.48", oldPrice: "16.48", image: "/image/navychair.jpg" },
              { name: "Graphic Design", department: "English Department", price: "6.48", oldPrice: "16.48", image: "/image/pinkplate2.jpg" },
              { name: "Graphic Design", department: "English Department", price: "6.48", oldPrice: "16.48", image: "/image/blackplate2.jpg" },
            ].map((product, i) => (
              <div
                key={i}
                className="flex flex-col items-start rounded-sm p-3"
                style={{ width: "239px", height: "442px", opacity: 1 }}
              >
                <div className="w-full h-[280px] bg-gray-200 relative mb-3">
                  <Image src={product.image} alt={product.name} fill className="object-cover" />
                </div>

                <h3 className="font-montserrat font-bold text-base leading-6 tracking-[0.1px] w-full text-left text-[#252B42]">
                  {product.name}
                </h3>
                <p className="text-gray-500 text-sm">{product.department}</p>

                <p className="text-sm">
                  <span className="line-through mr-2 text-gray-400">${product.oldPrice}</span>
                  <span className="text-green-600 font-bold">${product.price}</span>
                </p>
              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
}