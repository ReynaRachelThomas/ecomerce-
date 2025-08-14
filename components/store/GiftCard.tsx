import React from 'react';
import { Button } from "@/components/ui/button";
import { Gift, ArrowRight } from "lucide-react";

const GiftCard = () => {
  return (
    <section className="bg-green-50 py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center">
            <Gift className="h-16 w-16 text-green-600 mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-gray-900 mb-2">
              Freshio <span className="text-green-600 font-script">Organic Store</span>
            </h2>
            <h3 className="text-3xl font-bold text-green-700 mb-4">Gift Card</h3>
            <p className="text-gray-600 mb-8">Treat your friends with our gift cards!</p>
            <Button className="bg-white text-green-700 border border-green-700 hover:bg-green-50 rounded-full px-8">
              Discover Now <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="relative h-80 rounded-lg overflow-hidden">
            {/* You can place an image here */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GiftCard;
