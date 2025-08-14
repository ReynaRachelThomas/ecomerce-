import React from 'react';
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Mail,
  Clock,
  MapPin,
  ArrowRight,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* About Us */}
          <div>
            <h3 className="font-bold mb-4">ABOUT US</h3>
            <p className="text-sm text-gray-400 mb-4">
              We are a team of passionate people whose goal is to improve everyone's life through disruptive products. We build great products to solve your business problems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">QUICK LINKS</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-white">Services</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-white">Shop</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold mb-4">CALL US 24/7</h3>
            <div className="text-yellow-400 text-xl font-bold mb-8">(0123)-45-67-890</div>

            <h4 className="font-bold mb-4">SUBSCRIBE US</h4>
            <p className="text-sm mb-4">Sign up and get a voucher of worth $250.00</p>
            <div className="flex">
              <Input placeholder="Your email address" className="bg-white text-gray-900 rounded-l-full" />
              <Button className="bg-gray-900 hover:bg-gray-800 rounded-r-full px-4">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div>
              <div className="flex items-center mb-2">
                <Mail className="h-4 w-4 mr-2" />
                <span className="text-sm font-bold">EMAIL ADDRESS:</span>
              </div>
              <div className="text-sm">company@email.com</div>
            </div>

            <div>
              <div className="flex items-center mb-2">
                <Clock className="h-4 w-4 mr-2" />
                <span className="text-sm font-bold">OPENING HOURS:</span>
              </div>
              <div className="text-sm">Monday to Sunday: 7.30 am - 5.00 pm</div>
            </div>

            <div>
              <div className="flex items-center mb-2">
                <MapPin className="h-4 w-4 mr-2" />
                <span className="text-sm font-bold">ADDRESS OFFICE:</span>
              </div>
              <div className="text-sm">9066 Green Lake Drive Chevy Chase, MD 20815</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-green-800 py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-300 mb-4 md:mb-0">Copyright © 2025 Fruit. All Rights Reserved.</div>
            <div className="flex items-center space-x-4">
              {/* Payment method icons can go here */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
