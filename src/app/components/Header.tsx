// src/app/components/Navbar.tsx
import Link from "next/link";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaInstagram, FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";

const Header = () => {
  return (
    <header className="bg-[#23856D] text-white py-2 text-sm">
      <div className="container mx-auto max-w-[1440px] flex justify-between items-center">
        {/* Left section (phone & email) */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <FaPhoneAlt className="text-white text-[14px]" />
            <span>(225) 555-0118</span>
          </div>
          <div className="flex items-center gap-2">
            <MdEmail className="text-white text-[16px]" />
            <span>michelle.rivera@example.com</span>
          </div>
        </div>

        {/* Middle Text */}
        <div className="font-semibold">
          Follow Us and get a chance to win 80% off
        </div>

        {/* Right Section — Follow Us + Icons */}
        <div className="flex items-center gap-4">
          <span className="font-semibold">Follow Us :</span>
          <div className="flex items-center gap-3 text-[18px]">
            <FaInstagram />
            <FaYoutube />
            <FaFacebook />
            <FaTwitter />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
