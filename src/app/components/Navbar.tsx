// src/app/components/MainNavbar.tsx
import Link from "next/link";
import { FaUser, FaSearch, FaShoppingCart, FaHeart } from "react-icons/fa";

const MainNavbar = () => {
  return (
    <nav className="bg-white py-4">
      <div className="container mx-auto max-w-[1440px] flex justify-between items-center">
        {/* Logo */}
        <div className="text-[24px] font-bold text-[#252B42]">
          Bandage
        </div>

        {/* Menu */}
        <ul className="flex items-center gap-8 text-[16px] font-medium">
          <li><Link href="/" className="text-[#252B42]">Home</Link></li>

          <li className="flex items-center gap-1">
            <Link href="/shop" className="text-[#252B42]">Shop</Link>
            <span className="text-[#252B42] text-[14px]">▼</span>
          </li>

          <li><Link href="/about" className="text-[#252B42]">About</Link></li>
          <li><Link href="/blog" className="text-[#252B42]">Blog</Link></li>
          <li><Link href="/contact" className="text-[#252B42]">Contact</Link></li>
          <li><Link href="/pages" className="text-[#252B42]">Pages</Link></li>
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-6 text-[16px]">
          <Link href="/login" className="flex items-center gap-2 text-[#23A6F0] font-semibold">
            <FaUser className="text-[#23A6F0]" />
            Login / Register
          </Link>

          <FaSearch className="text-[#23A6F0] text-[18px] cursor-pointer" />

          <div className="flex items-center gap-1 cursor-pointer text-[#23A6F0]">
            <FaShoppingCart className="text-[18px]" />
            <span>1</span>
          </div>

          <div className="flex items-center gap-1 cursor-pointer text-[#23A6F0]">
            <FaHeart className="text-[18px]" />
            <span>1</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default MainNavbar;
