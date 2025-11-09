import { Button } from "@/components/ui/button";
import AboutUs from "@/ui-core/layouts/AboutUs";
import BrandLogosLine from "@/ui-core/layouts/BrandLogosLine";
import CategorySection from "@/ui-core/layouts/CategorySection";
import ContactAndRegisterSection from "@/ui-core/layouts/ContactAndRegisterSection";
import ContactUs from "@/ui-core/layouts/ContactUs";
import DailyDeals from "@/ui-core/layouts/DailyDeals";
import DesktopWelcome from "@/ui-core/layouts/DesktopWelcome";
import Footer from "@/ui-core/layouts/Footer";
import NewArrivals from "@/ui-core/layouts/NewArrivals";
import Parallax from "@/ui-core/layouts/Parallax";
import ProductsLine from "@/ui-core/layouts/ProductsLine";
import Reviews from "@/ui-core/layouts/ReviewSection";
import Welcome from "@/ui-core/layouts/Welcome";
import Image from "next/image";

export default function Home() {
  return (
    <main className="font-poppins">
      <div className="md:hidden">
      <Welcome />
      </div>
      <div className="hidden lg:block">
        <DesktopWelcome />
      </div>
      <CategorySection />
      <DailyDeals />
      <BrandLogosLine />
      <NewArrivals />
      <Parallax />
      <ContactAndRegisterSection />
      <ContactUs />
      <Footer />
    </main>
  );
}
