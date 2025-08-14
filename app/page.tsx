"use client";

import { useState } from "react";
import Header from "@/components/store/Header";
import Hero from "@/components/store/Hero";
import SuperFruits from "@/components/store/SuperFruits";
import BestSellers from "@/components/store/BestSellers";
import Stats from "@/components/store/Stats";
import GiftCard from "@/components/store/GiftCard";
import Testimonials from "@/components/store/Testimonials";
import Footer from "@/components/store/Footer";

export default function OrganicStore() {
  const [cartCount, setCartCount] = useState(0);

  const products = [
    {
      id: 1,
      name: "Organic Green Bell Pepper",
      image: "/images/green-bell-pepper.png",
      originalPrice: 20.99,
      salePrice: 14.99,
      discount: 28,
      rating: 4,
      inStock: true,
    },
    {
      id: 2,
      name: "Organic Fresh Gooseberry",
      image: "/images/gooseberry.png",
      originalPrice: 20.99,
      salePrice: 14.99,
      discount: 28,
      rating: 5,
      inStock: true,
    },
    {
      id: 3,
      name: "Organic Fresh Broccoli",
      image: "/images/broccoli.png",
      originalPrice: 20.99,
      salePrice: 14.99,
      discount: 28,
      rating: 4,
      inStock: true,
    },
    {
      id: 4,
      name: "Organic Red Onion",
      image: "/images/red-onion.png",
      originalPrice: 20.99,
      salePrice: 14.99,
      discount: 28,
      rating: 5,
      inStock: true,
    },
    {
      id: 5,
      name: "Organic Red Tomato",
      image: "/images/tomato.png",
      originalPrice: 20.99,
      salePrice: 14.99,
      discount: 28,
      rating: 4,
      inStock: true,
    },
    {
      id: 6,
      name: "Organic Ginger",
      image: "/images/ginger.png",
      originalPrice: 20.99,
      salePrice: 14.99,
      discount: 28,
      rating: 5,
      inStock: true,
    },
    {
      id: 7,
      name: "Organic Green Cabbage",
      image: "/images/cabbage.png",
      originalPrice: 20.99,
      salePrice: 14.99,
      discount: 28,
      rating: 4,
      inStock: true,
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Dianne Russell",
      company: "Apple Inc.",
      avatar: "/images/dianne-russell.png",
      review:
        "I have been using this service for a while now and I am very happy with it. The products are of high quality and the delivery is always on time.",
    },
    {
      id: 2,
      name: "John Doe",
      company: "Google Inc.",
      avatar: "/images/john-doe.png",
      review:
        "Also like the fact that I can pick my staples in the brown paper packs and glass containers at the zero waste section, with an idea to reduce plastic and also more convenient.",
    },
  ];

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header cartCount={cartCount} setCartCount={setCartCount} />
      <Hero />
      <SuperFruits products={products} addToCart={addToCart} />
      <BestSellers products={products} addToCart={addToCart} />
      <Stats />
      <GiftCard />
      <Testimonials testimonials={testimonials} />
      <Footer />
    </div>
  );
}

