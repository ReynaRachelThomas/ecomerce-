"use client";

import React from 'react';
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  User,
  Heart,
  ShoppingCart,
  ChevronDown,
} from "lucide-react";

interface HeaderProps {
  cartCount: number;
  setCartCount: React.Dispatch<React.SetStateAction<number>>;
}

const Header: React.FC<HeaderProps> = ({ cartCount }) => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Image
              src="/images/kiweM.png"
              alt="Logo"
              width={100}
              height={100}
              className="rounded-full"
            />
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="#"
              className="text-green-600 font-medium flex items-center"
            >
              Home <ChevronDown className="ml-1 h-4 w-4" />
            </Link>
            <Link
              href="#"
              className="text-gray-700 hover:text-green-600 flex items-center"
            >
              Shop <ChevronDown className="ml-1 h-4 w-4" />
            </Link>
            <Link
              href="#"
              className="text-gray-700 hover:text-green-600 flex items-center"
            >
              Pages <ChevronDown className="ml-1 h-4 w-4" />
            </Link>
            <Link href="#" className="text-gray-700 hover:text-green-600">
              Blog
            </Link>
            <Link href="#" className="text-gray-700 hover:text-green-600">
              Contact
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <Heart className="h-5 w-5" />
              <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs bg-orange-500">
                0
              </Badge>
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs bg-green-600">
                {cartCount}
              </Badge>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
