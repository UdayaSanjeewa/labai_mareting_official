"use client";

import * as React from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { EmblaOptionsType } from "embla-carousel";

const images = [
  "/welcomeImages/desktopBanner06.jpeg",
];

const bannerImages = [
  "/welcomeImages/desktopBanner07.jpeg",
];

export default function DesktopWelcome() {
  return (
        <section className="w-full h-[440px] flex">
      {/* Main Banner */}
      <div className="w-[70%] h-[440px]">
        <Carousel
          plugins={[Autoplay({ delay: 6000 })]}
          opts={{
            loop: true,
            align: "start",
          }}
          className="w-full h-[440px]"
        >
          <CarouselContent className="h-[440px]">
            {images.map((src, index) => (
              <CarouselItem key={index} className="relative h-[440px] w-full">
                <Image
                  src={src}
                  alt={`Slide ${index + 1}`}
                  fill
                  className="object-cover"
                  priority
                />
                {/* <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-4xl font-bold">
                  Labai Marketing
                </div> */}
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10" />
        </Carousel>
      </div>
      {/* Discount Banner */}
      <div className="w-[30%] h-[440px]">
        <Carousel
          plugins={[Autoplay({ delay: 6000 })]}
          opts={{
            loop: true,
            align: "start",
          }}
          className="w-full h-[440px]"
        >
          <CarouselContent className="h-[440px]">
            {bannerImages.map((src, index) => (
              <CarouselItem key={index} className="relative h-[440px] w-full">
                <div className="w-full flex justify-center items-center">
                <Image
                  src={src}
                  alt={`Slide ${index + 1}`}
                  fill
                  className="object-cover"
                  priority
                />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10" />
        </Carousel>
      </div>
    </section>
  );
}
