// src/app/components/Navbar.tsx
import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-gray-800 text-white p-4 h-[40px]">
      <div className="container mx-auto flex justify-between items-center max-w-[1440px]">
        <Link href="/" className="text-2xl font-bold">
          MyNextApp
        </Link>
      </div>
    </header>
  );
};

export default Header;