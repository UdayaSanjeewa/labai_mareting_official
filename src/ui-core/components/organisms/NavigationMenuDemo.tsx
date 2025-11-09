// "use client";

// import * as React from "react";
// import Link from "next/link";
// import { cn } from "@/lib/utils";
// import { GiHamburgerMenu } from "react-icons/gi";
// import {
//   NavigationMenu,
//   NavigationMenuItem,
//   NavigationMenuLink,
//   NavigationMenuList,
// } from "@/components/ui/navigation-menu";
// import Image from "next/image";
// import FoodStoreLogo from "/public/logos/labaiMarketingLogopng.png";

// export function NavigationMenuDemo() {
//   const [isSidebarOpen, setSidebarOpen] = React.useState(false);
//   const sidebarRef = React.useRef<HTMLDivElement>(null);

//   // Close sidebar on outside click
//   React.useEffect(() => {
//     function handleClickOutside(event: MouseEvent) {
//       if (
//         sidebarRef.current &&
//         !sidebarRef.current.contains(event.target as Node)
//       ) {
//         setSidebarOpen(false);
//       }
//     }
//     if (isSidebarOpen) {
//       document.addEventListener("mousedown", handleClickOutside);
//     }
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, [isSidebarOpen]);

//   return (
//     <>
//       {/* Navbar */}
//       <div className="relative z-50">
//         <div className="flex items-center justify-between bg-gradient-to-r from-green-800 to-green-500 px-6 py-3 shadow-md">
//           <div className="flex gap-6 items-center">
//             {/* Hamburger icon */}
//             <button onClick={() => setSidebarOpen(true)}>
//               <GiHamburgerMenu className="text-white text-4xl" />
//             </button>

//             {/* Logo */}
//             <Link href="/" className="flex items-center gap-3 text-white">
//               <Image src={FoodStoreLogo} alt="food store logo" className="w-40" />
//             </Link>
//           </div>

//           {/* Search */}
//           <input
//             type="text"
//             placeholder="Search for Products"
//             className="px-4 py-3 rounded-md w-[400px]"
//           />

//           {/* Menu Items */}
//           <NavigationMenu>
//             <NavigationMenuList className="space-x-3">
//               <NavItem label="Home" href="/" />
//               <NavItem label="About Us" href="#about" />
//               <NavItem label="Contact Us" href="#contactus" />
//             </NavigationMenuList>
//           </NavigationMenu>
//         </div>
//       </div>

//       {/* Sidebar + Overlay */}
//       {isSidebarOpen && (
//         <div className="fixed inset-0 z-40 flex">
//           {/* Overlay */}
//           <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-opacity duration-300 ease-in-out" />

//           {/* Sidebar */}
//           <div
//             ref={sidebarRef}
//             className={`relative bg-white w-64 h-full shadow-lg p-6 transition-transform duration-500 ease-in-out transform ${
//               isSidebarOpen ? "translate-x-0" : "translate-x-[-100%]"
//             } mt-24`}
//           >
//             {/* Close Button */}
//             <button
//               onClick={() => setSidebarOpen(false)}
//               className="absolute top-4 right-4 text-black text-2xl"
//             >
//               &times;
//             </button>

//             {/* Sidebar Links */}
//             <nav className="mt-10 space-y-4">
//               <Link href="/" className="block text-gray-800 hover:font-semibold">Home</Link>
//               <Link href="#about" className="block text-gray-800 hover:font-semibold">About Us</Link>
//               <Link href="#contactus" className="block text-gray-800 hover:font-semibold">Contact Us</Link>
//             </nav>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// function NavItem({ label, href }: { label: string; href: string }) {
//   return (
//     <NavigationMenuItem>
//       <Link href={href} legacyBehavior passHref>
//         <NavigationMenuLink
//           className={cn(
//             "text-white px-4 py-2 border border-white hover:bg-white hover:text-black transition-all duration-200 rounded-none shadow-sm"
//           )}
//         >
//           {label}
//         </NavigationMenuLink>
//       </Link>
//     </NavigationMenuItem>
//   );
// }
