"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { products } from "@/utils/newArrivalsProducts"; // You can rename or reuse `products`
import Link from "next/link";
import NewArrivalsCard from "../components/organisms/NewArrivalsCard";

const SCROLL_AMOUNT = 300;

const NewArrivals: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount =
        direction === "left" ? -SCROLL_AMOUNT : SCROLL_AMOUNT;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="relative px-16 py-24 container mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">New Arrivals</h2>
        <div className="flex items-center gap-2">
          <Link
            href="/products/new-arrivals"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            See All
          </Link>
          <button
            onClick={() => scroll("left")}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex overflow-x-auto space-x-4 scrollbar-hide scroll-smooth"
      >
        {products.map((item) => (
          <NewArrivalsCard deal={item} key={item.id} />
        ))}
      </div>
    </div>
  );
};

export default NewArrivals;
