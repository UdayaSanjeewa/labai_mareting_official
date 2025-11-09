"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Product } from "@/utils/products";

interface NewArrivalsProductCardProps {
  product: Product;
}

const NewArrivalsProductCard: React.FC<NewArrivalsProductCardProps> = ({
  product,
}) => {
  const prices = product.packs.map((pack) => pack.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  const priceRange =
    minPrice === maxPrice
      ? `Rs. ${minPrice.toLocaleString()}`
      : `Rs. ${minPrice.toLocaleString()} - Rs. ${maxPrice.toLocaleString()}`;

  return (
    <Link
      href={`/product-details/${product.id}`}
      className="min-w-[160px] max-w-[180px] flex-shrink-0"
    >
      <div className="bg-white rounded-lg p-2 flex flex-col items-center text-center group hover:shadow-lg transition relative cursor-pointer h-full">
        <div className="relative w-28 h-28 mb-2">
          <Image
            src={Array.isArray(product.image) ? product.image[0] : product.image}
            alt={product.name}
            fill
            className="object-contain"
          />
        </div>
        <p className="text-sm font-medium line-clamp-2 min-h-[2.75rem]">
          {product.name}
        </p>
        <p className="text-sm font-semibold text-gray-900">{priceRange}</p>
        <button className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-black text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
          <Plus size={16} />
        </button>
      </div>
    </Link>
  );
};

export default NewArrivalsProductCard;
