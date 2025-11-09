"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SquareMenu } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import Image from "next/image";
import FoodStoreLogo from "/public/logos/labaiMarketingLogopng.png";
import { GiHamburgerMenu } from "react-icons/gi";

const components: { title: string; href: string; description: string }[] = [
  {
    title: "Alert Dialog",
    href: "/docs/primitives/alert-dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  {
    title: "Hover Card",
    href: "/docs/primitives/hover-card",
    description:
      "For sighted users to preview content available behind a link.",
  },
  {
    title: "Progress",
    href: "/docs/primitives/progress",
    description:
      "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
  },
  {
    title: "Scroll-area",
    href: "/docs/primitives/scroll-area",
    description: "Visually or semantically separates content.",
  },
  {
    title: "Tabs",
    href: "/docs/primitives/tabs",
    description:
      "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
  },
  {
    title: "Tooltip",
    href: "/docs/primitives/tooltip",
    description:
      "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
  },
];

export function NavigationMenuDemo() {
  return (
    <div className="flex items-center justify-between bg-gradient-to-r from-green-800 to-green-500 px-6 py-3 shadow-md">
      <div className="flex gap-6 justify-center items-center">
        <div><GiHamburgerMenu className="text-white text-4xl" /></div>
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 text-white"
        >
          <Image src={FoodStoreLogo} alt="food store logo" className="w-40" />
          {/* <span className="text-2xl font-semibold tracking-wide">Labai Marketing</span> */}
        </Link>
      </div>
      <div>
        <input type="text" placeholder="Search for Products" className="px-4 py-4 rounded-md w-[400px] bg-white" />
      </div>

      {/* Navigation */}
      <NavigationMenu>
        <NavigationMenuList className="space-x-3">
          <NavItem label="Home" href="/" />
          <NavItem label="About Us" href="#about" />
          {/* <NavigationMenuItem>
            <NavigationMenuTrigger className="px-4 py-2 border border-white hover:bg-white hover:text-black transition-all duration-200 rounded-none shadow-sm">
              <Link href={"/products/wijaya-products"}>Products</Link>
            </NavigationMenuTrigger>
            <NavigationMenuContent className="mt-2 backdrop-blur-md bg-white/30 border border-white/40 shadow-lg p-4 rounded-md">
              <ul className="grid w-[400px] gap-3 md:w-[500px] md:grid-cols-2 lg:w-[400px]">
                {components.map((component) => (
                  <ListItem
                    key={component.title}
                    title={component.title}
                    href={component.href}
                  >
                    {component.description}
                  </ListItem>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem> */}
          <NavItem label="Contact Us" href="#contactus" />
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}

function NavItem({ label, href }: { label: string; href: string }) {
  return (
    <NavigationMenuItem>
      <Link href={href} legacyBehavior passHref>
        <NavigationMenuLink
          className={cn(
            "text-white px-4 py-2 border border-white hover:bg-white hover:text-black transition-all duration-200 rounded-none shadow-sm"
          )}
        >
          {label}
        </NavigationMenuLink>
      </Link>
    </NavigationMenuItem>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block space-y-1 p-3 text-sm text-black border border-white/20 bg-white/40 backdrop-blur-sm transition hover:bg-white hover:text-black no-underline outline-none",
            className
          )}
          {...props}
        >
          <div className="font-semibold">{title}</div>
          <p className="line-clamp-2 text-xs opacity-80">{children}</p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
