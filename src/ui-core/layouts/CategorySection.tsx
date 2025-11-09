import React from "react";
import Image from "next/image";
import Link from "next/link"; // ✅ Import Link
import { StaticImageData } from "next/image";

/* Sidebar Icons */
import GroceryIcon from "/public/categoryIcons/groceryItems.png";
import BeveragesIcon from "/public/categoryIcons/beverages.png";
import BiscuitsSweetsIcon from "/public/categoryIcons/buscuitsSweets.png";
import CleaningIcon from "/public/categoryIcons/cleaning.png";
import CosmeticsIcon from "/public/categoryIcons/cosmetics.png";
import DairyIcon from "/public/categoryIcons/dairy.png";
import FlourIcon from "/public/categoryIcons/flour.png";
import PersonalCareIcon from "/public/categoryIcons/personalCare.png";
import PoojaIcon from "/public/categoryIcons/pooja.png";
import SoyaNoodlesPastaIcon from "/public/categoryIcons/soyaNoodlesPasta.png";
import SpicesGrainsIcon from "/public/categoryIcons/spicesAndGrains.png";
import StationaryIcon from "/public/categoryIcons/stationary.png";

interface Category {
  id: number;
  title: string;
  icon: StaticImageData;
  href: string;
}

const categories: Category[] = [
  {
    id: 1,
    title: "Grocery Items",
    icon: GroceryIcon,
    href: "/products/groceryItems",
  },
  {
    id: 2,
    title: "Beverages & Tea, Coffee",
    icon: BeveragesIcon,
    href: "/products/beverages",
  },
  {
    id: 3,
    title: "Spices & Grains",
    icon: SpicesGrainsIcon,
    href: "/products/spicesGrains",
  },
  { id: 4, title: "Dairy", icon: DairyIcon, href: "/products/dairy" },
  { id: 5, title: "Flour", icon: FlourIcon, href: "/products/flour" },
  {
    id: 6,
    title: "Soya, Noodles & Pasta",
    icon: SoyaNoodlesPastaIcon,
    href: "/products/soyaNoodlesPasta",
  },
  {
    id: 7,
    title: "Personal Care",
    icon: PersonalCareIcon,
    href: "/products/personalCare",
  },
  {
    id: 8,
    title: "Pooja Items",
    icon: PoojaIcon,
    href: "/products/poojaItems",
  },
  {
    id: 9,
    title: "Cosmetics",
    icon: CosmeticsIcon,
    href: "/products/cosmetics",
  },
  {
    id: 10,
    title: "Biscuits & Sweets",
    icon: BiscuitsSweetsIcon,
    href: "/products/biscuitsSweets",
  },
  {
    id: 11,
    title: "Stationary",
    icon: StationaryIcon,
    href: "/products/stationary",
  },
  {
    id: 12,
    title: "Cleaning Products",
    icon: CleaningIcon,
    href: "/products/cleaning",
  },
];

const CategorySection: React.FC = () => {
  return (
    <section className="py-10 bg-white pt-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 justify-items-center">
          {categories.map((cat) => (
            <Link
              href={cat.href}
              key={cat.id}
              className="flex flex-col items-center text-center group cursor-pointer"
            >
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-gray-100 transition hover:shadow-md">
                <Image
                  src={cat.icon}
                  alt={cat.title}
                  fill
                  className="object-contain transition-transform duration-300 ease-in-out group-hover:scale-110 p-4"
                />
              </div>
              <span className="mt-2 text-sm sm:text-[13px] text-gray-700 group-hover:text-black font-medium">
                {cat.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
