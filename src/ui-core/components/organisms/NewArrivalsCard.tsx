// import Image from 'next/image'
// import Link from 'next/link'
// import React from 'react'
// import { Deal } from '@/utils/types/deal' // Adjust import path as needed

// function NewArrivalsCard({ deal }: { deal: Deal }) {
//   return (
//     <Link key={deal.id} href={`/product-details/${deal.id}`} passHref>
//       <div className="w-[240px] bg-[#d4edf8] shadow-md rounded-tl-3xl rounded-br-3xl p-4 border border-gray-200 flex flex-col h-[320px] cursor-pointer hover:shadow-lg transition pt-10">
//         <div className="relative w-full h-44 mb-2 flex items-center justify-center">
//           <Image
//             src={Array.isArray(deal.image) ? deal.image[0] : deal.image}
//             alt={deal.name}
//             fill
//             className="object-contain"
//           />
//         </div>
//         <p className="text-xl font-bold line-clamp-2">
//           {deal.name}
//         </p>
//         <p className="text-2xl font-bold text-red-600">{deal.packs[0].size}g</p>
//         <p className="text-xs line-through text-gray-500">Rs. {deal.packs[0].price}</p>
//       </div>
//     </Link>
//   )
// }

// export default NewArrivalsCard

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Deal } from '@/utils/types/deal'; // Adjust import path as needed

function NewArrivalsCard({ deal }: { deal: Deal }) {
  return (
    <Link key={deal.id} href={`/product-details/${deal.id}`} passHref>
      <div className="w-[240px] h-[320px] bg-[#d4edf8] shadow-md rounded-tl-3xl rounded-br-3xl p-4 border border-gray-200 flex flex-col justify-between cursor-pointer hover:shadow-xl transition-all pt-10 hover:bg-[#e3f2e6] hover:w-[270px] duration-500">
        <div className="relative w-full h-44 mb-2 flex items-center justify-center">
          <Image
            src={Array.isArray(deal.image) ? deal.image[0] : deal.image}
            alt={deal.name}
            fill
            className="object-contain"
          />
        </div>
        <div className="flex flex-col items-center">
          <p className="text-xl font-bold line-clamp-2 text-center">{deal.name}</p>
          <p className="text-2xl font-bold text-red-600">{deal.packs[0].size}g</p>
          <p className="text-xs line-through text-gray-500">Rs. {deal.packs[0].price}</p>
        </div>
      </div>
    </Link>
  );
}

export default NewArrivalsCard;
