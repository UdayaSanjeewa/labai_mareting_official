"use client";

import React from "react";
import Image from "next/image";
import { FaStar } from "react-icons/fa";
import Link from "next/link";
import { Product } from "@/utils/products";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  // Get the minimum and maximum price from available pack sizes
  const prices = product.packs.map((pack) => pack.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  // Format the price range
  const priceRange =
    minPrice === maxPrice
      ? `Rs. ${minPrice.toLocaleString()}`
      : `Rs. ${minPrice.toLocaleString()} - Rs. ${maxPrice.toLocaleString()}`;

  return (
    <Link href={`/product-details/${product.id}`}>
      <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 h-[400px]">
        <div className="relative w-full h-48 mb-4">
          <Image
            src={
              Array.isArray(product.image) ? product.image[0] : product.image
            }
            alt={product.name}
            layout="fill"
            objectFit="contain"
            className="rounded"
          />
        </div>
        <h3 className="text-md font-semibold">{product.name}</h3>
        <p className="text-sm text-gray-600">
          {product.description.split(" ").slice(0, 8).join(" ")}
          {product.description.split(" ").length > 20 && "..."}
        </p>
        <p className="text-red-600 text-lg font-bold mt-1">{priceRange}</p>
        <div className="flex items-center text-sm mt-1 text-yellow-500">
          {Array.from({ length: 5 }, (_, i) => (
            <FaStar
              key={i}
              className={
                i < Math.floor(product.rating)
                  ? "text-yellow-400"
                  : "text-gray-300"
              }
            />
          ))}
          <span className="ml-2 text-gray-500">{product.sold} sold</span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
