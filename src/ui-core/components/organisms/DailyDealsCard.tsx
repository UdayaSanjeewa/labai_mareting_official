import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { Deal } from '@/utils/types/deal' // Adjust import path as needed

function DailyDealsCard({ deal }: { deal: Deal }) {
  return (
    <Link key={deal.id} href={`/product-details/${deal.id}`} passHref>
      <div className="w-[240px] bg-[#d4edf8] shadow-md rounded-tl-3xl rounded-br-3xl p-4 border border-gray-200 flex flex-col h-[400px] cursor-pointer hover:shadow-xl transition-all pt-10 hover:bg-[#e3f2e6] hover:w-[270px] duration-500">
        <div className="relative w-full h-44 mb-2 flex items-center justify-center">
          <Image
            src={Array.isArray(deal.image) ? deal.image[0] : deal.image}
            alt={deal.name}
            fill
            className="object-contain"
          />
        </div>
        <div className='flex flex-col items-center'>
        <p className="text-xl font-bold line-clamp-2">
          {deal.name}
        </p>
        <p className="text-2xl font-bold text-red-600">{deal.packs[0].size}g</p>
        <p className="text-xs line-through text-gray-500">Rs. {deal.packs[0].price}</p>
        <div className="flex gap-1 mt-1">
          <span className="text-sm text-white bg-red-500 px-1.5 py-0.5 rounded flex justify-center items-center">
            {10}%
          </span>
          <span className="text-xs text-yellow-800 bg-yellow-200 px-1.5 py-0.5 rounded">
            DAILY DEALS
          </span>
        </div>
        <p className="text-2xl font-bold text-red-600">Rs. {Math.ceil(deal.packs[0].price - (((deal.packs[0].price)/100) * 10))}</p>
        </div>
      </div>
    </Link>
  )
}

export default DailyDealsCard
