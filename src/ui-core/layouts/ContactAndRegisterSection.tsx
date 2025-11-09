import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import { FaPhoneVolume } from "react-icons/fa6";
import CustomerServiceImage from "/public/contactAndRegisterSection/customerServiceImage.png";
import TeamImage from "/public/contactAndRegisterSection/teamImage.png";
import { FaRegRegistered } from "react-icons/fa6";

function ContactAndRegisterSection() {
  return (
    <div className="flex h-[240px] flex-col md:flex-row mb-44 md:mb-0">
      <div className="md:w-[50%] bg-[#4f8636] text-white flex justify-center items-center p-4">
        <div>
        <h4 className="flex gap-2 items-center text-2xl font-bold"><FaPhoneVolume className="" /> HOTLINE</h4>
        <Link
          href="/delivery-areas"
          className="group flex gap-2 items-center text-xl pl-2 md:pl-2"
        >
          We Deliver
          <FaArrowRight className="text-xl transition-all duration-300 group-hover:ml-2" />
        </Link>
        <p className="max-w-72 mt-6 text-sm lg:text-[16px]">Now you can order online and get a delivery to your door step.</p>
        </div>
        <Image src={CustomerServiceImage} alt="cutomer service image" height={200} width={200} />
      </div>
      <div className="md:w-[50%] bg-[#202555] text-white flex justify-center items-center p-4">
                <div>
        <h4 className="flex gap-2 items-center text-2xl font-bold md:pl-8 pl-6"><FaRegRegistered /> Register</h4>
        <Link
          href="/register-now"
          className="group flex gap-2 items-center text-xl pl-24"
        >
          NOW
          <FaArrowRight className="text-xl transition-all duration-300 group-hover:ml-2" />
        </Link>
        <p className="max-w-72 mt-6 text-sm md:pl-8 lg:text-[16px] pl-6">Register now to shop online and enjoy exclusive deals today.
</p>
        </div>
        <Image src={TeamImage} alt="cutomer service image" height={230} width={230} />
      </div>
    </div>
  );
}

export default ContactAndRegisterSection;
