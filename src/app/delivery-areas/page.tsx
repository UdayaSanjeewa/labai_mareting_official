import Image from 'next/image';
import React from 'react'
import { IoMdArrowDropright } from "react-icons/io";
import DeliveryImage from "/public/deliveryAreasPage/deliveryImage.png";
import SuburbList from '@/ui-core/layouts/SuburbList';

function DeliveryAreas() {
  return (
    <div>
    <div className='bg-gradient-to-r from-customGreen1 to-customGreen2 flex text-white py-4 pl-4 md:pl-0'>
      <div className='w-[50%] flex justify-center items-center'>
        <div>
        <p className='flex text-xs items-center mb-2'>Home <IoMdArrowDropright className='text-xl' /> Delivery Grid</p>
        <h2 className='text-3xl font-bold'>Our Delivery Areas</h2>
        </div>
      </div>
      <div className='w-[50%] flex justify-center items-center'>
        <Image src={DeliveryImage} alt='delivery image' height={160} width={160} />
      </div>
    </div>
    <SuburbList />
    </div>
  )
}

export default DeliveryAreas