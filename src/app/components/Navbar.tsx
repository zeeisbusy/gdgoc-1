// src/app/components/MainNavbar.tsx
import Link from "next/link";
import { FaUser, FaSearch, FaShoppingCart, FaHeart } from "react-icons/fa";

const MainNavbar = () => {
  return (
    <nav className="bg-white py-6 border-b border-[#E5E5E5]">
      <div className="mx-auto max-w-[1440px] flex justify-between items-center px-4">

        {/* Logo */}
        <div className="text-[24px] font-bold text-[#252B42] leading-none">
          Bandage
        </div>

        {/* Menu */}
        <ul className="flex items-center gap-[40px] text-[16px] font-medium leading-none">
          <li><Link href="/" className="text-[#737373]">Home</Link></li>

          <li className="flex items-center gap-1">
            <Link href="/shop" className="text-[#252B42] font-semibold">Shop</Link>
            <span className="text-[#252B42] text-[14px] font-semibold">▼</span>
          </li>

          <li><Link href="/about" className="text-[#737373]">About</Link></li>
          <li><Link href="/blog" className="text-[#737373]">Blog</Link></li>
          <li><Link href="/contact" className="text-[#737373]">Contact</Link></li>
          <li><Link href="/pages" className="text-[#737373]">Pages</Link></li>
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-[32px] text-[16px] font-semibold leading-none">
          <Link href="/login" className="flex items-center gap-2 text-[#23A6F0]">
            <FaUser className="text-[18px]" />
            Login / Register
          </Link>

          <FaSearch className="text-[20px] text-[#23A6F0] cursor-pointer" />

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
