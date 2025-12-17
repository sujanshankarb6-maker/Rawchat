"use client";

import React from "react";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";

const Navbar = () => {
  return (
    <nav className="bg-gray-600 text-white shadow-lg">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-wide
                     bg-clip-text text-transparent
                     bg-gradient-to-r from-sky-400 via-cyan-400 to-indigo-400"
        >
          RawChat
        </Link>

        {/* Navigation Links */}
        <ul className="flex items-center space-x-6">
          <li>
            <Link href="/" className="hover:text-gray-300 transition">
              Home
            </Link>
          </li>

          <li>
            <Link href="/forums" className="hover:text-gray-300 transition">
              Forums
            </Link>
          </li>

          

          {/* User Button */}
          <li className="flex items-center">
            <UserButton afterSignOutUrl="/" />
          </li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;
