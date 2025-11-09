"use client"

import React from "react"
import { motion } from "framer-motion"
import Image from "next/image"

const products = [
  {
    title: "Spices",
    image: "/productsLineImages/spices.jpg",
    description: "Flavor-packed, hand-picked spices to elevate every dish.",
  },
  {
    title: "Flour",
    image: "/productsLineImages/flour.jpg",
    description: "Premium quality flour for perfect baking and cooking.",
  },
  {
    title: "Beverages",
    image: "/productsLineImages/beverages.jpg",
    description: "Refreshing drinks made with natural ingredients.",
  },
]

export default function ProductsLine() {
  return (
    <section className="w-full bg-gray-100 py-20 px-4 md:px-10 lg:px-20" id="products">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-gray-800"
        >
          Our Product Line
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="h-96 w-full">
                <Image
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-cover transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-1"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70 group-hover:from-black/40 transition-colors duration-500"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-end p-6 text-white transition-all duration-500 group-hover:translate-y-0 translate-y-12">
                <h3 className="text-3xl font-bold mb-2">{product.title}</h3>
                <p className="text-base opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center italic">
                  {product.description}
                </p>
                <button className="mt-4 bg-orange-600 hover:bg-orange-700 transition-colors py-2 px-5 rounded-full text-sm font-semibold shadow-md">
                  See More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
