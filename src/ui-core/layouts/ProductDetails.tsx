"use client";

import Link from "next/link";
import React, { useRef } from "react";
import { IoMdArrowRoundBack } from "react-icons/io";
import { useRouter } from "next/navigation";
import Image from "next/image";
import AddtoCartButton from "../components/molecules/AddtoCartButton";
import { FaShoppingCart } from "react-icons/fa";

interface ProductImage {
  url: string;
}

interface Pack {
  size: number;
  price: number;
}

interface Product {
  id: number;
  name: string;
  images: ProductImage[];
  description: string;
  category: string;
  seller: string;
  medicalValues: string;
  ingredients: string;
  rating: number;
  sold: number;
  packs: Pack[];
  backToLink: string;
}

interface ProductDetailsProps {
  product: Product;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ product }) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const router = useRouter();

  const setImgPreview = (url: string) => {
    if (imgRef.current) {
      imgRef.current.src = url;
    }
  };

  return (
    <section className="py-10 bg-white">
      <div className="container max-w-screen-xl px-4 mx-auto">
        <button
          onClick={() => router.back()}
          className="flex gap-2 justify-center items-center mb-4 bg-blue-600 w-[180px] py-2 rounded-md text-white hover:bg-blue-500 transition-all duration-300"
        >
          <IoMdArrowRoundBack /> Back to Products
        </button>
        <div className="grid grid-cols-1 gap-8 mb-5 sm:grid-cols-2">
          <aside>
            <div className="p-3 mb-5 text-center border border-gray-200 rounded shadow-sm">
              <img
                ref={imgRef}
                className="inline-block object-cover"
                src={
                  product?.images[0]
                    ? product.images[0].url
                    : "/images/default_product.png"
                }
                alt="Product title"
                width="340"
                height="340"
              />
            </div>
            <div className="space-x-2 overflow-auto text-center whitespace-nowrap">
              {product?.images?.map((img, index) => (
                <a
                  key={index}
                  className="inline-block p-1 border border-gray-200 rounded-md cursor-pointer hover:border-blue-500"
                  onClick={() => setImgPreview(img.url)}
                >
                  <img
                    className="w-14 h-14"
                    src={img.url}
                    alt="Product thumbnail"
                    width="500"
                    height="500"
                  />
                </a>
              ))}
            </div>
          </aside>
          <main>
            <div className="flex gap-2 pb-6">
              <button
                className="inline-block px-4 py-2 text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 w-[50%]"
                onClick={() => router.push(`/buy-now/${product.id}`)}
              >
                <i className="mr-2 fa fa-shopping-cart"></i>
                Order Now
              </button>
              <a
                href={`/add-to-cart/${product.id}`}
                className="flex gap-2 bg-green-500 hover:bg-green-600 text-white justify-center items-center rounded-lg px-4 py-2 w-[50%] transition-all duration-300"
              >
                <FaShoppingCart className="text-lg" /> Add to Cart
              </a>
            </div>
            <h2 className="mb-4 text-2xl font-semibold">{product?.name}</h2>

            <div className="flex flex-wrap items-center mb-2 space-x-2">
              <svg
                width="6px"
                height="6px"
                viewBox="0 0 6 6"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="3" cy="3" r="3" fill="#DBDBDB" />
              </svg>

              <span className="text-green-500">Verified</span>
            </div>
            <p className="mb-4 text-gray-500">{product?.description}</p>

            {/* Show Packs */}
            <div className="mb-5">
              <h3 className="font-semibold">Available Packs:</h3>
              <ul>
                {/* {product?.packs?.map((pack, index) => (
                  <li key={index} className="mb-2">
                    <span className="font-medium">Size: {pack.size}g</span> - 
                    <span className="font-medium"> Rs. {pack.price}</span>
                  </li>
                ))} */}
                {product?.packs?.map((pack, index) => (
                  <li key={index} className="mb-2">
                    <span className="font-medium">
                      Size:{" "}
                      {pack.size > 999
                        ? `${pack.size / 1000}Kg`
                        : `${pack.size}g`}
                    </span>{" "}
                    -<span className="font-medium"> Rs. {pack.price}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="mb-5">
              <li className="mb-1">
                <b className="inline-block font-medium w-36">Stock Sold:</b>
                <span className="text-gray-500">{product?.sold}</span>
              </li>
              <li className="mb-1">
                <b className="inline-block font-medium w-36">Rating:</b>
                <span className="text-gray-500">{product?.rating} ⭐</span>
              </li>
              <li className="mb-1">
                <b className="inline-block font-medium w-36">Category:</b>
                <span className="text-gray-500">{product?.category}</span>
              </li>
              <li className="mb-1">
                <b className="inline-block font-medium w-36">Seller / Brand:</b>
                <span className="text-gray-500">{product?.seller}</span>
              </li>
              <li className="mb-1">
                <b className="inline-block font-medium w-36">Ingredients:</b>
                <span className="text-gray-500">{product?.ingredients}</span>
              </li>
              <li className="mb-1">
                <b className="inline-block font-medium w-36">
                  Medical Benefits:
                </b>
                <span className="text-gray-500">{product?.medicalValues}</span>
              </li>
            </ul>
          </main>
        </div>
        <hr />
      </div>
    </section>
  );
};

export default ProductDetails;
