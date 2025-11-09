// "use client"

// import * as React from "react"
// import Image from "next/image"
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious
// } from "../../components/ui/carousel"
// import Autoplay from "embla-carousel-autoplay"

// const images = [
//   "/sliderImages/foodSliderImage01.jpg",
//   "/sliderImages/foodSliderImage02.avif",
//   "/sliderImages/foodSliderImage03.avif",
//   "/sliderImages/foodSliderImage04.jpg",
// ]

// export default function Welcome() {
//   return (
//     <section className="w-full h-[440px] relative flex ">
//       <div className="w-[70%]" id="banner">
//       <Carousel
//         plugins={[Autoplay({ delay: 6000 })]}
//         opts={{
//           loop: true,
//           align: "start",
//         }}
//         className="w-full h-full"
//       >
//         <CarouselContent className="h-full">
//           {images.map((src, index) => (
//             <CarouselItem key={index} className="relative h-[440px] w-full">
//               <Image
//                 src={src}
//                 alt={`Slide ${index + 1}`}
//                 fill
//                 className="object-cover"
//                 priority
//               />
//               <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-4xl font-bold">
//                 Labai Marketing
//               </div>
//             </CarouselItem>
//           ))}
//         </CarouselContent>
//         <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10" />
//         <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10" />
//       </Carousel>
//       </div>
//       <div className="w-[30%]" id="discounts">

//       </div>
//     </section>
//   )
// }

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
  "/welcomeImages/desktopBanner01.jpeg",
];

const bannerImages = [
  "/welcomeImages/welcomeImage05.jpeg",
  "/welcomeImages/mobileBanner02.jpeg",
  "/welcomeImages/mobileBanner03.jpeg",
  "/welcomeImages/mobileBanner04.jpeg",
  "/welcomeImages/mobileBanner05.jpeg"
];

export default function Welcome() {
  return (
    <section className="w-full h-[440px]">
      {/* Main Banner */}
      <div className="w-full h-[440px] hidden md:block">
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
      <div className="w-full h-[400px] bg-slate-200 md:hidden">
        <Carousel
          plugins={[Autoplay({ delay: 6000 })]}
          opts={{
            loop: true,
            align: "start",
          }}
          className="w-full h-[400px]"
        >
          <CarouselContent className="h-[400px]">
            {bannerImages.map((src, index) => (
              <CarouselItem key={index} className="relative h-[400px] w-full">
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
