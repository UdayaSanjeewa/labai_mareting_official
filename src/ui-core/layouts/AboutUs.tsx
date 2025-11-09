"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutUs() {
  return (
    <section
      className="w-full bg-white py-20 px-4 md:px-10 lg:px-20"
      id="about"
    >
      <div className="max-w-6xl mx-auto flex md:flex-row items-center gap-10 flex-col">
        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center md:text-left">About Us</h2>
          <p className="text-gray-600 text-md leading-relaxed text-justify">
            Welcome to{" "}
            <span className="text-green-500 font-semibold">
              Laabai Marketing
            </span>{" "}
            – Your One-Stop Shop for Everyday Essentials&#33; At Laabai Marketing,
            we believe in making your shopping experience convenient,
            affordable, and delightful. Based at laabaimarketing.com, our store
            is your trusted destination for a wide range of quality products
            that cater to every household need. From the rich aroma of authentic
            spices to the everyday groceries that stock your kitchen, we&#39;ve got
            you covered. Explore our diverse selection.
          </p>
          <p className="text-gray-600 text-md leading-relaxed text-justify">
            We&#39;re committed to offering quality, value, and convenience all in
            one place. Whether you&#39;re stocking up for the week or picking up a
            few essentials, Laabai Marketing is here to serve your needs with a
            seamless online shopping experience and excellent customer care.
            Thank you for choosing Laabai Marketing — where quality meets
            affordability.
          </p>
        </motion.div>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2"
        >
          <div className="relative w-full h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/aboutUsSection/aboutUs.jpg" // 👈 Update path to your actual image
              alt="About Tasty Food Store"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
