'use client';

import React from 'react';
import Image from 'next/image';
import { FaStar } from 'react-icons/fa';

const products = [
  {
    id: 1,
    name: 'Herbexo Masala Tea Powder',
    description: '10 Herb & Spice Blend for Kadak Masala',
    price: 1839,
    image: '/wijayaProductsImages/teaPowder.webp',
    sold: 123,
    rating: 4.5,
  },
  {
    id: 2,
    name: 'Masala Chai / Kava Kahatta',
    description: 'Masala Chai Spice Mix with Ceylon Black Tea',
    price: 740,
    image: '/wijayaProductsImages/teaPowder.webp',
    sold: 732,
    rating: 4.8,
  },
  {
    id: 3,
    name: 'Golden Tips Mint Matcha',
    description: 'Healthy Organic Japanese Green Tea',
    price: 3490,
    image: '/wijayaProductsImages/teaPowder.webp',
    sold: 7,
    rating: 4.2,
  },
  {
    id: 4,
    name: 'Golden Tips Lemon Matcha',
    description: 'Japanese Lemon Matcha Green Tea Powder',
    price: 2899,
    image: '/wijayaProductsImages/teaPowder.webp',
    sold: 13,
    rating: 4.0,
  },
];

const MixedProducts = () => {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50">
      {/* Sidebar */}
      {/* <aside className="w-full lg:w-1/5 p-6 bg-white shadow-md">
        <h2 className="text-lg font-semibold mb-4">Categories</h2>
        <ul className="space-y-2 text-sm">
          <li>Tea</li>
          <li>Coffee</li>
          <li>Herbal Drinks</li>
          <li>Spices</li>
          <li className="text-orange-600 cursor-pointer hover:underline">View More</li>
        </ul>

        <h2 className="text-lg font-semibold mt-6 mb-4">Brands</h2>
        <ul className="space-y-2 text-sm">
          <li><input type="checkbox" className="mr-2" />Wijaya</li>
          <li><input type="checkbox" className="mr-2" />Dilmah</li>
          <li><input type="checkbox" className="mr-2" />Mlesna</li>
          <li><input type="checkbox" className="mr-2" />Ancient</li>
          <li><input type="checkbox" className="mr-2" />Nonine</li>
        </ul>
      </aside> */}

      {/* Main Content */}
      <main className="flex-1 p-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">Wijaya Products</h1>
          <select className="border rounded px-3 py-1 text-sm">
            <option>Best Match</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Most Popular</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow hover:shadow-lg transition p-4">
              <div className="relative w-full h-48 mb-4">
                <Image
                  src={product.image}
                  alt={product.name}
                  layout="fill"
                  objectFit="contain"
                  className="rounded"
                />
              </div>
              <h3 className="text-md font-semibold">{product.name}</h3>
              <p className="text-sm text-gray-600">{product.description}</p>
              <p className="text-red-600 text-lg font-bold mt-1">Rs. {product.price.toLocaleString()}</p>
              <div className="flex items-center text-sm mt-1 text-yellow-500">
                {Array.from({ length: 5 }, (_, i) => (
                  <FaStar key={i} className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'} />
                ))}
                <span className="ml-2 text-gray-500">{product.sold} sold</span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default MixedProducts;
