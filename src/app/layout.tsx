// // import type { Metadata } from "next";
// // import { Inter } from "next/font/google";
// // import "./globals.css";
// // import { NavigationMenuDemo } from "@/ui-core/components/organisms/Navbar";
// // import { NewNavbar } from "@/ui-core/components/organisms/NewNavbar";

// // const inter = Inter({ subsets: ["latin"] });

// // export const metadata: Metadata = {
// //   title: "Labai Marketing",
// //   description: "Grocery Store Application",
// // };

// // export default function RootLayout({
// //   children,
// // }: Readonly<{
// //   children: React.ReactNode;
// // }>) {
// //   return (
// //     <html lang="en">
// //       <body className={inter.className}>
// //         {/* <NavigationMenuDemo /> */}
// //         <NewNavbar />
// //         {children}
// //         </body>
// //     </html>
// //   );
// // }

// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";
// import { NewNavbar } from "@/ui-core/components/organisms/NewNavbar";
// import { ToastContainer } from "react-toastify";
// import 'react-toastify/dist/ReactToastify.css';

// const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "Laabai Marketing",
//   description: "Grocery Store Application",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body
//       // className={inter.className}
//       className="pt-[120px]"
//       >
//         <NewNavbar />
//         <ToastContainer
//           position="top-right"
//           autoClose={3000}
//           hideProgressBar={false}
//           newestOnTop={false}
//           closeOnClick
//           rtl={false}
//           pauseOnFocusLoss
//           draggable
//           pauseOnHover
//           theme="light"
//         />
//         {children}
//       </body>
//     </html>
//   );
// }

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Poppins } from "next/font/google";
import "./globals.css";
import { NewNavbar } from "@/ui-core/components/organisms/NewNavbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { CartWrapper } from "@/context/CartContext";

const inter = Inter({ subsets: ["latin"] });

const poppins = Poppins({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Laabai Marketing",
  description: "Grocery Store Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-poppins md:pt-[120px] pt-[95px]">
        <CartWrapper>
          <NewNavbar />
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
          {children}
        </CartWrapper>
      </body>
    </html>
  );
}
