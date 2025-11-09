"use client";

import * as React from "react";
import Link from "next/link";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import Image from "next/image";
import { FiSearch } from "react-icons/fi";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FaShoppingCart } from "react-icons/fa";

/* Logos and Category Icons */
import FoodStoreLogo from "/public/logos/labaiMarketingLogopng.png";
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
import { useCartContext } from "@/context/CartContext";

export function NewNavbar() {
  const [searchText, setSearchText] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const { cart } = useCartContext();

  let cartItems = cart.length;

  useEffect(()=>{
    cartItems = cart.length;
  }, [cart])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const trimmed = searchText.trim();
      if (trimmed === "") {
        alert("Please enter a valid search term.");
        return;
      }
      router.push(`/filtered/${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <div className="drawer z-50">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content">
        <div
          className={`navbar fixed top-0 w-full z-50 transition-all duration-300 
          ${
            isScrolled
              ? "backdrop-blur-md bg-white/30 shadow-md py-2"
              : "bg-gradient-to-r from-[#0e2a4f] to-[#18355b] py-4"
          } px-4 md:px-10`}
        >
          {/* Hamburger Icon */}
          <div className="flex-none">
            <label
              htmlFor="my-drawer-2"
              className="px-3 py-1 text-white hover:bg-white hover:text-black transition-all duration-200 shadow-sm rounded cursor-pointer flex items-center"
            >
              <GiHamburgerMenu
                className={`${isScrolled ? "text-2xl" : "text-4xl"}`}
              />
            </label>
          </div>

          {/* Logo */}
          <div className="flex-1 lg:pr-20 xl:pr-0">
            <Link href="/" className="flex items-center gap-3 text-white">
              <Image
                src={FoodStoreLogo}
                alt="food store logo"
                className={`transition-all duration-300 ${isScrolled ? "w-40" : "w-44"}`}
              />
            </Link>
          </div>

          <div className="fixed right-2 top-32 z-50 lg:hidden">
            <Link
              href="/cart"
              className="px-2 py-2 border border-white text-white hover:bg-red-400 hover:text-black transition-all duration-200 shadow-sm rounded-tl-xl rounded-br-xl text-xs flex gap-2 bg-red-600"
            >
              <FaShoppingCart /> ({cartItems})
            </Link>
          </div>

          {/* Search Bar */}
          <div className="flex-none mr-4 flex items-center gap-2">
            <input
              type="text"
              placeholder="Search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={handleKeyDown}
              className={`border border-gray-300 rounded-tl-3xl rounded-br-3xl px-3 text-lg transition-all duration-300 bg-white text-black outline-none 
                ${isScrolled ? "md:w-[280px] lg:w-[300px] py-1 w-[100px]" : "md:w-[280px] lg:w-[340px] xl:w-[500px] py-3 w-[100px]"}`}
            />
            <button
              onClick={() => {
                const trimmed = searchText.trim();
                if (trimmed === "") {
                  alert("Please enter a valid search term.");
                  return;
                }
                router.push(`/filtered/${encodeURIComponent(trimmed)}`);
              }}
              className={`border border-white px-2 ${isScrolled ? "py-2" : "py-4"} text-white hover:bg-white hover:text-black transition-all duration-300 rounded-tl-2xl rounded-br-2xl`}
            >
              <FiSearch className="text-xl" />
            </button>
          </div>

          {/* Nav Items */}
          <div className="flex-none hidden xl:flex gap-2 lg:mr-8 lg:ml-8">
            <NavItem label="Home" href="/" />
            <NavItem label="About Us" href="/about-us" />
            <NavItem label="Contact Us" href="#contactus" />
            <Link
              href="/cart"
              className="px-4 py-2 border border-white text-white hover:bg-red-400 hover:text-black transition-all duration-200 shadow-sm rounded-tl-xl rounded-br-xl text-xs flex gap-2 bg-red-600"
            >
              <FaShoppingCart /> Cart ({cartItems})
            </Link>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="drawer-side">
        <label htmlFor="my-drawer-2" className="drawer-overlay"></label>
        <div className="menu p-4 w-80 min-h-full bg-base-200 text-base-content relative pt-24 z-50">
          <label
            htmlFor="my-drawer-2"
            className="absolute top-4 right-4 text-2xl cursor-pointer"
          >
            <RxCross2 />
          </label>
          <ul className="mt-10 space-y-2">
            <li>
              <NavItemSideBar
                label="Grocery Items"
                href="/products/groceryItems"
                icon={
                  <Image
                    src={GroceryIcon}
                    alt="icon"
                    width={20}
                    height={20}
                    className="inline-block mr-2"
                  />
                }
              />
            </li>
            <li>
              <NavItemSideBar
                label="Beverages & Tea, Coffee"
                href="/products/beverages"
                icon={
                  <Image
                    src={BeveragesIcon}
                    alt="icon"
                    width={20}
                    height={20}
                    className="inline-block mr-2"
                  />
                }
              />
            </li>
            <li>
              <NavItemSideBar
                label="Spices & Grains"
                href="/products/spicesGrains"
                icon={
                  <Image
                    src={SpicesGrainsIcon}
                    alt="icon"
                    width={20}
                    height={20}
                    className="inline-block mr-2"
                  />
                }
              />
            </li>
            <li>
              <NavItemSideBar
                label="Dairy"
                href="/products/dairy"
                icon={
                  <Image
                    src={DairyIcon}
                    alt="icon"
                    width={20}
                    height={20}
                    className="inline-block mr-2"
                  />
                }
              />
            </li>
            <li>
              <NavItemSideBar
                label="Flour"
                href="/products/flour"
                icon={
                  <Image
                    src={FlourIcon}
                    alt="icon"
                    width={20}
                    height={20}
                    className="inline-block mr-2"
                  />
                }
              />
            </li>
            <li>
              <NavItemSideBar
                label="Soya, Noodles & Pasta"
                href="/products/soyaNoodlesPasta"
                icon={
                  <Image
                    src={SoyaNoodlesPastaIcon}
                    alt="icon"
                    width={20}
                    height={20}
                    className="inline-block mr-2"
                  />
                }
              />
            </li>
            <li>
              <NavItemSideBar
                label="Personal Care"
                href="/products/personalCare"
                icon={
                  <Image
                    src={PersonalCareIcon}
                    alt="icon"
                    width={20}
                    height={20}
                    className="inline-block mr-2"
                  />
                }
              />
            </li>
            <li>
              <NavItemSideBar
                label="Pooja Items"
                href="/products/poojaItems"
                icon={
                  <Image
                    src={PoojaIcon}
                    alt="icon"
                    width={20}
                    height={20}
                    className="inline-block mr-2"
                  />
                }
              />
            </li>
            <li>
              <NavItemSideBar
                label="Cosmetics"
                href="/products/cosmetics"
                icon={
                  <Image
                    src={CosmeticsIcon}
                    alt="icon"
                    width={20}
                    height={20}
                    className="inline-block mr-2"
                  />
                }
              />
            </li>
            <li>
              <NavItemSideBar
                label="Biscuits & Sweets"
                href="/products/biscuitsSweets"
                icon={
                  <Image
                    src={BiscuitsSweetsIcon}
                    alt="icon"
                    width={20}
                    height={20}
                    className="inline-block mr-2"
                  />
                }
              />
            </li>
            <li>
              <NavItemSideBar
                label="Stationary"
                href="/products/stationary"
                icon={
                  <Image
                    src={StationaryIcon}
                    alt="icon"
                    width={20}
                    height={20}
                    className="inline-block mr-2"
                  />
                }
              />
            </li>
            <li>
              <NavItemSideBar
                label="Cleaning Products"
                href="/products/cleaning"
                icon={
                  <Image
                    src={CleaningIcon}
                    alt="icon"
                    width={20}
                    height={20}
                    className="inline-block mr-2"
                  />
                }
              />
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function NavItem({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="px-4 py-2 border border-white text-white hover:bg-white hover:text-black transition-all duration-200 shadow-sm rounded-tl-xl rounded-br-xl text-xs"
    >
      {label}
    </Link>
  );
}

function NavItemSideBar({
  label,
  href,
  icon,
}: {
  label: string;
  href: string;
  icon?: React.ReactNode;
}) {
  const handleClick = () => {
    const drawerCheckbox = document.getElementById(
      "my-drawer-2"
    ) as HTMLInputElement;
    if (drawerCheckbox) drawerCheckbox.checked = false;
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className="flex items-center gap-2 px-4 py-2 border border-white hover:bg-white hover:text-black transition-all duration-200 shadow-sm rounded-none"
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}
