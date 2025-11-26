// src/app/components/MainNavbar.tsx
import Link from "next/link";
import { FaUser, FaSearch, FaShoppingCart, FaHeart } from "react-icons/fa";
import Image from "next/image";

const MainNavbar = () => {
  return (
    <nav className="bg-white py-6 border-b border-[rgba(229,229,229,0.5)]">
      <div className="mx-auto max-w-[1440px] flex justify-between items-center px-4">

        {/* Logo */}
        <div className="text-[24px] font-bold text-[#252B42] leading-none">
          Bandage
        </div>

        {/* Menu */}
        <ul className="flex items-center gap-[40px] text-[16px] font-medium leading-none">
          <li><Link href="/" className="text-[#737373] font-montserrat font-bold text-sm leading-6 tracking-wider">Home</Link></li>

          <li className="flex items-center gap-1">
            <Link href="/shop" className="text-[#252B42] font-montserrat font-medium text-sm leading-7 tracking-wider">Shop</Link>
            <Image src="/image/Vectordown.png" alt="dropdown" width={10} height={10} className="inline-block" />
          </li>

          <li><Link href="/about" className="text-[#737373] font-montserrat font-bold text-sm leading-6 tracking-wider">About</Link></li>
          <li><Link href="/blog" className="text-[#737373] font-montserrat font-bold text-sm leading-6 tracking-wider">Blog</Link></li>
          <li><Link href="/contact" className="text-[#737373] font-montserrat font-bold text-sm leading-6 tracking-wider">Contact</Link></li>
          <li><Link href="/pages" className="text-[#737373] font-montserrat font-bold text-sm leading-6 tracking-wider">Pages</Link></li>
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-[32px] text-[16px] font-semibold leading-none">
          <Link href="/login" className="flex items-center gap-2 text-[#23A6F0] font-montserrat font-bold text-sm leading-6 tracking-wider">
            <Image src="/image/Vectororg.svg" alt="organization" width={18} height={18} className="inline-block" />
            Login / Register
          </Link>

          <FaSearch className="text-[16px] text-[#23A6F0] cursor-pointer" />

          <div className="flex items-center gap-1 cursor-pointer text-[#23A6F0]">
            <FaShoppingCart className="text-[20px]" />
            <span>1</span>
          </div>

          <div className="flex items-center gap-1 cursor-pointer text-[#23A6F0]">
            <FaHeart className="text-[20px]" />
            <span>1</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default MainNavbar;