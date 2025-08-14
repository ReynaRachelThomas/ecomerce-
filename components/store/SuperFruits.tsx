import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ArrowRight } from "lucide-react";

import React from 'react';

interface Product {
  id: number;
  name: string;
  image: string;
  originalPrice: number;
  salePrice: number;
  discount: number;
}

interface SuperFruitsProps {
  products: Product[];
  addToCart: (product: Product) => void;
}

const SuperFruits: React.FC<SuperFruitsProps> = ({ products, addToCart }) => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 items-start mb-12">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Shop Super <span className="text-green-600 font-script">Fruits</span>
            </h2>
            <p className="text-gray-600">
              Our location, farmers and the produce are chosen with attention and care. Know more!
            </p>
          </div>
        
          {products.slice(0, 3).map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-shadow border-0">
              <CardContent className="p-6">
                <div className="relative mb-4">
                  {product.discount > 0 && (
                    <Badge className="absolute top-2 left-2 bg-red-500 text-white">-{product.discount}%</Badge>
                  )}
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={200}
                    height={200}
                    className="w-full h-48 object-contain mx-auto"
                  />
                </div>

                <div className="flex mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-gray-300" />
                  ))}
                </div>

                <h3 className="font-medium text-gray-900 mb-3 line-clamp-2">{product.name}</h3>

                <div className="flex items-center gap-2 mb-4">
                  {product.originalPrice !== product.salePrice && (
                    <span className="text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                  )}
                  <span className="text-green-600 font-bold text-lg">${product.salePrice.toFixed(2)}</span>
                </div>

                <Button
                  variant="outline"
                  className="w-full border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuperFruits;
