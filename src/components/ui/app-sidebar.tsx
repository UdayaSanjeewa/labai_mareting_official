import { Calendar, Home, Inbox, Search, Settings } from "lucide-react";
/* Sidebar Icons */
import GroceryIcon from "/public/categoryIcons/groceryItems.png";
import BeveragesIcon from "/public/categoryIcons/beverages.png";
import BiscuitsSweetsIcon from "/public/categoryIcons/buscuitsSweets.png";
import CleaningIcon from "/public/categoryIcons/cleaning.png";
import CosmeticsIcon from "/public/categoryIcons/cosmetics.png";
import DairyIcon from "/public/categoryIcons/dairy.png";
import FlourIcon from "/public/categoryIcons//flour.png";
import PersonalCareIcon from "/public/categoryIcons/personalCare.png";
import PoojaIcon from "/public/categoryIcons/pooja.png";
import SoyaNoodlesPastaIcon from "/public/categoryIcons/soyaNoodlesPasta.png";
import SpicesGrainsIcon from "/public/categoryIcons/spicesAndGrains.png";
import StationaryIcon from "/public/categoryIcons/stationary.png";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Image from "next/image";

// Menu items.
const items = [
  {
    title: "Grocery Items",
    url: "/products/groceryItems",
    icon: (
      <Image src={GroceryIcon} alt="Beverages Icon" width={20} height={20} />
    ),
  },
  {
    title: "Beverages & Tea, Coffee",
    url: "/products/beverages",
    icon: (
      <Image src={BeveragesIcon} alt="Beverages Icon" width={20} height={20} />
    ),
  },
  {
    title: "Spices & Grains",
    url: "/products/spicesGrains",
    icon: (
      <Image
        src={SpicesGrainsIcon}
        alt="Beverages Icon"
        width={20}
        height={20}
      />
    ),
  },
  {
    title: "Dairy",
    url: "/products/dairy",
    icon: <Image src={DairyIcon} alt="Beverages Icon" width={20} height={20} />,
  },
  {
    title: "Flour",
    url: "/products/flour",
    icon: <Image src={FlourIcon} alt="Beverages Icon" width={20} height={20} />,
  },
  {
    title: "Soya, Noodles & Pasta",
    url: "/products/soyaNoodlesPasta",
    icon: (
      <Image
        src={SoyaNoodlesPastaIcon}
        alt="Beverages Icon"
        width={20}
        height={20}
      />
    ),
  },
  {
    title: "Personal Care",
    url: "/products/personalCare",
    icon: (
      <Image
        src={PersonalCareIcon}
        alt="Beverages Icon"
        width={20}
        height={20}
      />
    ),
  },
  {
    title: "Pooja Items",
    url: "/products/poojaItems",
    icon: <Image src={PoojaIcon} alt="Beverages Icon" width={20} height={20} />,
  },
  {
    title: "Cosmetics",
    url: "/products/cosmetics",
    icon: (
      <Image src={CosmeticsIcon} alt="Beverages Icon" width={20} height={20} />
    ),
  },
  {
    title: "Biscuits & Sweets",
    url: "/products/biscuitsSweets",
    icon: (
      <Image
        src={BiscuitsSweetsIcon}
        alt="Beverages Icon"
        width={20}
        height={20}
      />
    ),
  },
  {
    title: "Stationary",
    url: "/products/stationary",
    icon: (
      <Image src={StationaryIcon} alt="Beverages Icon" width={20} height={20} />
    ),
  },
  {
    title: "Cleaning Products",
    url: "/products/cleaning",
    icon: (
      <Image src={CleaningIcon} alt="Beverages Icon" width={20} height={20} />
    ),
  },
];

export function AppSidebar() {
  return (
    <Sidebar className="mt-[114px]">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Categories</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {/* {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))} */}
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url} className="flex items-center gap-2">
                      {item.icon}
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
