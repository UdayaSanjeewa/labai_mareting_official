"use client";

import React from "react";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Image from "next/image";
import ContactUsImage from "/public/contactUsSection/contactUs.jpg";
import { IoCall } from "react-icons/io5";
import { IoLogoWhatsapp } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { FaFacebook } from "react-icons/fa";

const ContactUs = () => {
  const formik = useFormik({
    initialValues: {
      customername: "",
      email: "",
      message: "",
    },
    validationSchema: Yup.object({
      customername: Yup.string()
        .min(2, "Name must be at least 2 characters")
        .required("Name is required"),
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      message: Yup.string()
        .min(10, "Message must be at least 10 characters")
        .required("Message is required"),
    }),
    onSubmit: async (values, { resetForm, setSubmitting }) => {
      const toastId = toast.loading("Sending your message...");
      try {
        await axios.post("/api/contactmail", values);

        toast.update(toastId, {
          render: "Message sent successfully!",
          type: "success",
          isLoading: false,
          autoClose: 3000,
        });

        resetForm();
      } catch (error) {
        toast.update(toastId, {
          render: "Failed to send your message.",
          type: "error",
          isLoading: false,
          autoClose: 3000,
        });
        console.error("Email sending error:", error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    // <section id="contactus" className="bg-white py-16 px-6 md:px-12">
    //   <div className="max-w-6xl mx-auto">
    //     <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
    //       Contact Us
    //     </h2>
    //     <div className="grid md:grid-cols-2 gap-10 items-start">
    //       {/* Contact Info */}
    //       <div className="space-y-6 -mt-10">
    //         {/* <p className="text-gray-700 text-lg">
    //           Have questions or feedback? We&apos;d love to hear from you!
    //         </p>
    //         <div>
    //           <h4 className="text-xl font-semibold text-orange-600">Address</h4>
    //           <p className="text-gray-600">Maithree Road, Weedagama</p>
    //         </div>
    //         <div>
    //           <h4 className="text-xl font-semibold text-orange-600">Phone</h4>
    //           <p className="text-gray-600">077 811 5720</p>
    //         </div>
    //         <div>
    //           <h4 className="text-xl font-semibold text-orange-600">Email</h4>
    //           <p className="text-gray-600">laabaimarketing@gmail.com</p>
    //         </div> */}
    //         <div className="">
    //           <Image src={ContactUsImage} alt="contact us image" className="w-[80%]" />
    //         </div>
    //         <div className="flex flex-col items-start">
    //           <p className="flex gap-2 text-lg font-bold justify-center items-center"><IoCall className="text-xl" /> 077 811 5720</p>
    //           <p className="flex gap-2 text-lg font-bold justify-center items-center"><IoLogoWhatsapp className="text-xl" />077 811 5720</p>
    //           <p className="flex gap-2 text-lg font-bold justify-center items-center"><MdEmail className="text-xl" /> laabaimarketing@gmail.com</p>
    //           <p className="flex gap-2 text-lg font-bold justify-center items-center"><FaFacebook className="text-xl" />LaabaiMarketing</p>
    //         </div>
    //       </div>

    //       {/* Formik Form */}
    //       <form
    //         onSubmit={formik.handleSubmit}
    //         className="space-y-6 bg-gray-50 p-6 rounded-lg shadow-lg"
    //       >
    //         {/* Name Field */}
    //         <div>
    //           <label
    //             htmlFor="customername"
    //             className="block text-sm font-medium text-gray-700"
    //           >
    //             Name
    //           </label>
    //           <input
    //             id="customername"
    //             name="customername"
    //             type="text"
    //             onChange={formik.handleChange}
    //             onBlur={formik.handleBlur}
    //             value={formik.values.customername}
    //             className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
    //           />
    //           {formik.touched.customername && formik.errors.customername && (
    //             <p className="text-red-500 text-sm mt-1">
    //               {formik.errors.customername}
    //             </p>
    //           )}
    //         </div>

    //         {/* Email Field */}
    //         <div>
    //           <label
    //             htmlFor="email"
    //             className="block text-sm font-medium text-gray-700"
    //           >
    //             Email
    //           </label>
    //           <input
    //             id="email"
    //             name="email"
    //             type="email"
    //             onChange={formik.handleChange}
    //             onBlur={formik.handleBlur}
    //             value={formik.values.email}
    //             className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
    //           />
    //           {formik.touched.email && formik.errors.email && (
    //             <p className="text-red-500 text-sm mt-1">
    //               {formik.errors.email}
    //             </p>
    //           )}
    //         </div>

    //         {/* Message Field */}
    //         <div>
    //           <label
    //             htmlFor="message"
    //             className="block text-sm font-medium text-gray-700"
    //           >
    //             Message
    //           </label>
    //           <textarea
    //             id="message"
    //             name="message"
    //             rows={4}
    //             onChange={formik.handleChange}
    //             onBlur={formik.handleBlur}
    //             value={formik.values.message}
    //             className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
    //           />
    //           {formik.touched.message && formik.errors.message && (
    //             <p className="text-red-500 text-sm mt-1">
    //               {formik.errors.message}
    //             </p>
    //           )}
    //         </div>

    //         <button
    //           type="submit"
    //           disabled={formik.isSubmitting}
    //           className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md transition disabled:opacity-50"
    //         >
    //           {formik.isSubmitting ? "Sending..." : "Send Message"}
    //         </button>
    //       </form>
    //     </div>
    //   </div>
    //   <ToastContainer position="top-right" />
    // </section>
//     <section id="contactus" className="bg-white py-16 px-4 sm:px-6 md:px-12">
//   <div className="max-w-6xl mx-auto">
//     <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-10 sm:mb-12">
//       Contact Us
//     </h2>

//     <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start">
//       {/* Left - Image + Contact Info */}
//       <div className="space-y-8">
//         <Image
//           src={ContactUsImage}
//           alt="Contact Us"
//           className="rounded-lg shadow-md w-[90%] object-cover h-auto ml-10"
//         />

//         <div className="md:space-y-4 text-gray-800 text-base sm:text-lg md:pl-0 pl-16">
//           <div className="md:flex gap-52">
//           <p className="flex items-center gap-3 font-medium">
//             <IoCall className="text-xl sm:text-2xl text-green-600" /> 077 811 5720
//           </p>
//           <p className="flex items-center gap-3 font-medium">
//             <IoLogoWhatsapp className="text-xl sm:text-2xl text-green-600" /> 077 811 5720
//           </p>
//           </div>
//           <div className="md:flex gap-[76px]">
//           <p className="flex items-center gap-3 font-medium">
//             <MdEmail className="text-xl sm:text-2xl text-red-500" /> laabaimarketing@gmail.com
//           </p>
//           <p className="flex items-center gap-3 font-medium">
//             <FaFacebook className="text-xl sm:text-2xl text-blue-600" /> LaabaiMarketing
//           </p>
//           </div>
//         </div>
//       </div>

//       {/* Right - Form */}
//       <form
//         onSubmit={formik.handleSubmit}
//         className="space-y-6 bg-white border border-gray-200 p-6 sm:p-8 rounded-xl shadow-xl"
//       >
//         {/* Name */}
//         <div>
//           <label htmlFor="customername" className="block text-sm font-medium text-gray-700">
//             Name
//           </label>
//           <input
//             id="customername"
//             name="customername"
//             type="text"
//             onChange={formik.handleChange}
//             onBlur={formik.handleBlur}
//             value={formik.values.customername}
//             className="mt-2 block w-full border border-gray-300 rounded-lg p-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-green-500"
//           />
//           {formik.touched.customername && formik.errors.customername && (
//             <p className="text-red-500 text-sm mt-1">{formik.errors.customername}</p>
//           )}
//         </div>

//         {/* Email */}
//         <div>
//           <label htmlFor="email" className="block text-sm font-medium text-gray-700">
//             Email
//           </label>
//           <input
//             id="email"
//             name="email"
//             type="email"
//             onChange={formik.handleChange}
//             onBlur={formik.handleBlur}
//             value={formik.values.email}
//             className="mt-2 block w-full border border-gray-300 rounded-lg p-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-green-500"
//           />
//           {formik.touched.email && formik.errors.email && (
//             <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
//           )}
//         </div>

//         {/* Message */}
//         <div>
//           <label htmlFor="message" className="block text-sm font-medium text-gray-700">
//             Message
//           </label>
//           <textarea
//             id="message"
//             name="message"
//             rows={4}
//             onChange={formik.handleChange}
//             onBlur={formik.handleBlur}
//             value={formik.values.message}
//             className="mt-2 block w-full border border-gray-300 rounded-lg p-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-green-500"
//           />
//           {formik.touched.message && formik.errors.message && (
//             <p className="text-red-500 text-sm mt-1">{formik.errors.message}</p>
//           )}
//         </div>

//         {/* Submit */}
//         <button
//           type="submit"
//           disabled={formik.isSubmitting}
//           className="w-full bg-[#ff7a00] hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 text-sm sm:text-base disabled:opacity-50"
//         >
//           {formik.isSubmitting ? "Sending..." : "Send Message"}
//         </button>
//       </form>
//     </div>
//   </div>

//   <ToastContainer position="top-right" />
// </section>
<section id="contactus" className="bg-white py-16 px-4 sm:px-6 lg:px-12">
  <div className="max-w-6xl mx-auto">
    <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
      Contact Us
    </h2>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      {/* Left - Image & Contact Info */}
      <div className="space-y-8 flex flex-col items-center lg:items-start">
        <Image
          src={ContactUsImage}
          alt="Contact Us"
          className="w-[80%] h-auto rounded-xl shadow-md"
        />

        <div className="text-gray-800 flex gap-16">
          <p className="flex items-center gap-3 text-base sm:text-lg font-medium">
            <IoCall className="text-xl sm:text-2xl text-green-600" />
            077 811 5720
          </p>
          <p className="flex items-center gap-3 text-base sm:text-lg font-medium">
            <IoLogoWhatsapp className="text-xl sm:text-2xl text-green-600" />
            077 811 5720
          </p>
          {/* <p className="flex items-center gap-3 text-base sm:text-lg font-medium">
            <MdEmail className="text-xl sm:text-2xl text-red-500" />
            laabaimarketing@gmail.com
          </p>
          <p className="flex items-center gap-3 text-base sm:text-lg font-medium">
            <FaFacebook className="text-xl sm:text-2xl text-blue-600" />
            LaabaiMarketing
          </p> */}
        </div>
      </div>

      {/* Right - Form */}
      <form
        onSubmit={formik.handleSubmit}
        className="space-y-6 bg-white border border-gray-200 p-6 sm:p-8 rounded-xl shadow-xl"
      >
        {/* Name */}
        <div>
          <label htmlFor="customername" className="block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            id="customername"
            name="customername"
            type="text"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.customername}
            className="mt-2 block w-full border border-gray-300 rounded-md p-3 text-sm sm:text-base focus:ring-2 focus:ring-green-500 bg-white"
          />
          {formik.touched.customername && formik.errors.customername && (
            <p className="text-red-500 text-sm mt-1">{formik.errors.customername}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
            className="mt-2 block w-full border border-gray-300 rounded-md p-3 text-sm sm:text-base focus:ring-2 focus:ring-green-500 bg-white"
          />
          {formik.touched.email && formik.errors.email && (
            <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
          )}
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.message}
            className="mt-2 block w-full border border-gray-300 rounded-md p-3 text-sm sm:text-base focus:ring-2 focus:ring-green-500 bg-white"
          />
          {formik.touched.message && formik.errors.message && (
            <p className="text-red-500 text-sm mt-1">{formik.errors.message}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={formik.isSubmitting}
          className="w-full bg-[#ff7a00] hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg text-sm sm:text-base transition duration-200 disabled:opacity-50"
        >
          {formik.isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  </div>

  {/* <ToastContainer position="top-right" /> */}
</section>


  );
};

export default ContactUs;
