"use client"

import React from "react"
import Image from "next/image"

const logos = [
  "/brandLogos/atlasLogo.jpg",
  "/brandLogos/belloselogo.webp",
  "/brandLogos/cblLogo.png",
  "/brandLogos/darltbutlerLogo.jpg",
  "/brandLogos/edinboroughLogo.png",
  "/brandLogos/freelanLogo.png",
  "/brandLogos/harishchandraLogo.jpg",
  "/brandLogos/hayleysLogo.png",
  "/brandLogos/hemasLogo.png",
  "/brandLogos/kistLogo.png",
  "/brandLogos/linkNatural.png",
  "/brandLogos/malibanLogo.jpg",
  "/brandLogos/nestleLogo.png",
  "/brandLogos/primaLogo.png",
  "/brandLogos/raigam.jpg",
  "/brandLogos/siddhalepaLogo.jpg",
  "/brandLogos/unileverLogo.png",
  "/brandLogos/watawalaLogo.jpg",
  "/brandLogos/wijayaLogo.jpg",
]

export default function BrandLogosLine() {
  return (
    <div className="overflow-hidden whitespace-nowrap bg-white py-10">
      <div className="animate-marquee inline-flex gap-12"> {/* hover:[animation-play-state:paused] */} 
        {logos.concat(logos).map((src, index) => (
          <div key={index} className="relative w-44 h-[100px]">
            <Image
              src={src}
              alt={`Logo ${index}`}
              fill
              className="object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
