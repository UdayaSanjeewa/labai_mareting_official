"use client"

import * as React from "react"
import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem
} from "../../components/ui/carousel"
import { reviews } from "@/utils/customerReviews"

export default function ReviewSection() {
  return (
    <section className="py-16 bg-white text-gray-800">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10 text-green-700">
          What Our Customers Say
        </h2>
        <Carousel
          plugins={[Autoplay({ delay: 5000 })]}
          opts={{
            loop: true,
            align: "center",
          }}
          className="w-full max-w-3xl mx-auto"
        >
          <CarouselContent>
            {reviews.map((review, index) => (
              <CarouselItem key={index} className="px-4">
                <div className="bg-gray-100 p-6 rounded-2xl shadow-md text-center">
                  <p className="text-lg italic text-gray-700 mb-4">&quot;{review.message}&quot;</p>
                  <h3 className="font-semibold text-green-700">{review.name}</h3>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  )
}
