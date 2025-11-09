// import Image from "next/image";
// import React from "react";
// import TeamImage from "/public/contactAndRegisterSection/teamImage.png";

// function RegisterNow() {
//   return (
//     <div className="flex bg-[#f5f5f5] px-24">
//         <div className="w-[50%] justify-center items-center flex">
//             <Image src={TeamImage} alt="team image" height={600} width={600} />
//         </div>
//       <div className="py-10 px-5 md:px-20 w-[50%]" id="register">
//         <h2 className="text-2xl md:text-3xl font-bold text-center text-[#202555] mb-6">
//           Register to Shop Online
//         </h2>
//         <form className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md space-y-4">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-semibold mb-1">Name</label>
//               <input
//                 type="text"
//                 placeholder="Enter your name"
//                 className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-semibold mb-1">
//                 Area (Location)
//               </label>
//               <input
//                 type="text"
//                 placeholder="Enter your area"
//                 className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-semibold mb-1">Mobile</label>
//               <input
//                 type="tel"
//                 placeholder="Enter mobile number"
//                 className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-semibold mb-1">
//                 WhatsApp
//               </label>
//               <input
//                 type="tel"
//                 placeholder="Enter WhatsApp number"
//                 className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//               />
//             </div>
//             <div className="md:col-span-2">
//               <label className="block text-sm font-semibold mb-1">Email</label>
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//               />
//             </div>
//           </div>
//           <button
//             type="submit"
//             className="bg-[#65a946] text-white py-2 px-6 rounded-md hover:bg-[#578d3e] transition-all"
//           >
//             Register Now
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default RegisterNow;

// "use client";

// import Image from "next/image";
// import React, { useState } from "react";
// import TeamImage from "/public/contactAndRegisterSection/teamImage.png";

// function RegisterNow() {
//   const [mobile, setMobile] = useState("");
//   const [whatsapp, setWhatsapp] = useState("");
//   const [copyToWhatsapp, setCopyToWhatsapp] = useState(false);

//   const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     setMobile(value);
//     if (copyToWhatsapp) {
//       setWhatsapp(value);
//     }
//   };

//   const handleCopyCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const checked = e.target.checked;
//     setCopyToWhatsapp(checked);
//     if (checked) {
//       setWhatsapp(mobile); // Copy mobile to WhatsApp
//     } else {
//       setWhatsapp(""); // Clear WhatsApp when unchecked
//     }
//   };

//   return (
//     <div className="flex bg-[#f5f5f5] px-24">
//       <div className="w-[50%] justify-center items-center flex">
//         <Image src={TeamImage} alt="team image" height={600} width={600} />
//       </div>
//       <div className="py-10 px-5 md:px-20 w-[50%]" id="register">
//         <h2 className="text-2xl md:text-3xl font-bold text-center text-[#202555] mb-6">
//           Register to Shop Online
//         </h2>
//         <form className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md space-y-4">
//           <div className="flex flex-col">
//             <div className="mb-2">
//               <label className="block text-sm font-semibold mb-1">Name</label>
//               <input
//                 type="text"
//                 placeholder="Enter your name"
//                 className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//               />
//             </div>
//             <div className="mb-2">
//               <label className="block text-sm font-semibold mb-1">
//                 Area (Location)
//               </label>
//               <input
//                 type="text"
//                 placeholder="Enter your area"
//                 className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//               />
//             </div>
//             <div className="flex flex-col w-full mb-2">
//               <div className="mb-2">
//                 <label className="block text-sm font-semibold mb-1">
//                   Mobile
//                 </label>
//                 <input
//                   type="tel"
//                   placeholder="Enter mobile number"
//                   value={mobile}
//                   onChange={handleMobileChange}
//                   className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//                 />
//               </div>

//               <label className="block text-sm font-semibold mb-1">
//                 WhatsApp
//               </label>
//               <label className="text-sm block">
//                 <input
//                   type="checkbox"
//                   checked={copyToWhatsapp}
//                   onChange={handleCopyCheckbox}
//                   className="mr-2"
//                 />
//                 Same as mobile number
//               </label>
//               <input
//                 type="tel"
//                 placeholder="Enter WhatsApp number"
//                 value={whatsapp}
//                 onChange={(e) => setWhatsapp(e.target.value)}
//                 className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//               />
//             </div>
//             <div className="md:col-span-2">
//               <label className="block text-sm font-semibold mb-1">Email</label>
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//               />
//             </div>
//           </div>
//           <button
//             type="submit"
//             className="bg-[#65a946] text-white py-2 px-6 rounded-md hover:bg-[#578d3e] transition-all"
//           >
//             Register Now
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default RegisterNow;

// "use client";

// import Image from "next/image";
// import React, { useState } from "react";
// import TeamImage from "/public/contactAndRegisterSection/teamImage.png";

// function RegisterNow() {
//   const [name, setName] = useState("");
//   const [area, setArea] = useState("");
//   const [mobile, setMobile] = useState("");
//   const [whatsapp, setWhatsapp] = useState("");
//   const [email, setEmail] = useState("");
//   const [copyToWhatsapp, setCopyToWhatsapp] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);
//   const [error, setError] = useState("");

//   const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     setMobile(value);
//     if (copyToWhatsapp) setWhatsapp(value);
//   };

//   const handleCopyCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const checked = e.target.checked;
//     setCopyToWhatsapp(checked);
//     if (checked) {
//       setWhatsapp(mobile);
//     } else {
//       setWhatsapp("");
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setSuccess(false);
//     setError("");

//     const payload = {
//       customername: name,
//       email,
//       message: `
//         Area: ${area}<br/>
//         Mobile: ${mobile}<br/>
//         WhatsApp: ${whatsapp}
//       `,
//     };

//     try {
//       const res = await fetch("/api/registeremail", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const data = await res.json();

//       if (data.success) {
//         setSuccess(true);
//         setName("");
//         setArea("");
//         setMobile("");
//         setWhatsapp("");
//         setEmail("");
//         setCopyToWhatsapp(false);
//       } else {
//         throw new Error("Failed to send email");
//       }
//     } catch (err) {
//       setError("Failed to send your registration. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex bg-[#f5f5f5] px-4 md:px-24 flex-col md:flex-row">
//       <div className="md:w-[50%] justify-center items-center flex mb-6 md:mb-0">
//         <Image src={TeamImage} alt="team image" height={600} width={600} />
//       </div>
//       <div className="py-10 px-5 md:px-20 md:w-[50%]" id="register">
//         <h2 className="text-2xl md:text-3xl font-bold text-center text-[#202555] mb-6">
//           Register to Shop Online
//         </h2>
//         <form
//           onSubmit={handleSubmit}
//           className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md space-y-4"
//         >
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-semibold mb-1">Name</label>
//               <input
//                 type="text"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 placeholder="Enter your name"
//                 className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//                 required
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-semibold mb-1">
//                 Area (Location)
//               </label>
//               <input
//                 type="text"
//                 value={area}
//                 onChange={(e) => setArea(e.target.value)}
//                 placeholder="Enter your area"
//                 className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//                 required
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-semibold mb-1">Mobile</label>
//               <input
//                 type="tel"
//                 value={mobile}
//                 onChange={handleMobileChange}
//                 placeholder="Enter mobile number"
//                 className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//                 required
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-semibold mb-1">WhatsApp</label>
//               <label className="text-sm block mb-1">
//                 <input
//                   type="checkbox"
//                   checked={copyToWhatsapp}
//                   onChange={handleCopyCheckbox}
//                   className="mr-2"
//                 />
//                 Same as mobile number
//               </label>
//               <input
//                 type="tel"
//                 value={whatsapp}
//                 onChange={(e) => setWhatsapp(e.target.value)}
//                 placeholder="Enter WhatsApp number"
//                 className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//                 required
//               />
//             </div>
//             <div className="md:col-span-2">
//               <label className="block text-sm font-semibold mb-1">Email</label>
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="Enter your email"
//                 className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//                 required
//               />
//             </div>
//           </div>
//           <button
//             type="submit"
//             disabled={loading}
//             className="bg-[#65a946] text-white py-2 px-6 rounded-md hover:bg-[#578d3e] transition-all disabled:opacity-60"
//           >
//             {loading ? "Sending..." : "Register Now"}
//           </button>

//           {success && (
//             <p className="text-green-600 font-medium text-sm mt-2">
//               Registration submitted successfully!
//             </p>
//           )}
//           {error && (
//             <p className="text-red-600 font-medium text-sm mt-2">{error}</p>
//           )}
//         </form>
//       </div>
//     </div>
//   );
// }

// export default RegisterNow;

// "use client";

// import Image from "next/image";
// import React, { useState } from "react";
// import TeamImage from "/public/contactAndRegisterSection/teamImage.png";
// import { useFormik } from "formik";
// import * as Yup from "yup";

// function RegisterNow() {
//   const [copyToWhatsapp, setCopyToWhatsapp] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);
//   const [error, setError] = useState("");

//   const formik = useFormik({
//     initialValues: {
//       name: "",
//       area: "",
//       mobile: "",
//       whatsapp: "",
//       email: "",
//     },
//     validationSchema: Yup.object({
//       name: Yup.string().required("Name is required"),
//       area: Yup.string().required("Area is required"),
//       mobile: Yup.string()
//         .matches(/^\d{10}$/, "Mobile must be 10 digits")
//         .required("Mobile is required"),
//       whatsapp: Yup.string()
//         .matches(/^\d{10}$/, "WhatsApp must be 10 digits")
//         .required("WhatsApp is required"),
//       email: Yup.string().email("Invalid email").required("Email is required"),
//     }),
//     onSubmit: async (values, { resetForm }) => {
//       setLoading(true);
//       setSuccess(false);
//       setError("");

//       const payload = {
//         customername: values.name,
//         email: values.email,
//         message: `
//           Area: ${values.area}<br/>
//           Mobile: ${values.mobile}<br/>
//           WhatsApp: ${values.whatsapp}
//         `,
//       };

//       try {
//         const res = await fetch("/api/registeremail", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//         });

//         const data = await res.json();

//         if (data.success) {
//           setSuccess(true);
//           resetForm();
//           setCopyToWhatsapp(false);
//         } else {
//           throw new Error("Failed to send email");
//         }
//       } catch (err) {
//         setError("Failed to send your registration. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     },
//   });

//   const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     formik.setFieldValue("mobile", value);
//     if (copyToWhatsapp) formik.setFieldValue("whatsapp", value);
//   };

//   const handleCopyCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const checked = e.target.checked;
//     setCopyToWhatsapp(checked);
//     if (checked) {
//       formik.setFieldValue("whatsapp", formik.values.mobile);
//     } else {
//       formik.setFieldValue("whatsapp", "");
//     }
//   };

//   return (
//     <div className="flex bg-[#f5f5f5] px-4 md:px-24 flex-col md:flex-row">
//       <div className="md:w-[50%] justify-center items-center flex mb-6 md:mb-0">
//         <Image src={TeamImage} alt="team image" height={600} width={600} />
//       </div>
//       <div className="py-10 px-5 md:px-20 md:w-[50%]" id="register">
//         <h2 className="text-2xl md:text-3xl font-bold text-center text-[#202555] mb-6">
//           Register to Shop Online
//         </h2>
//         <form
//           onSubmit={formik.handleSubmit}
//           className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md space-y-4"
//         >
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-semibold mb-1">Name</label>
//               <input
//                 type="text"
//                 name="name"
//                 value={formik.values.name}
//                 onChange={formik.handleChange}
//                 onBlur={formik.handleBlur}
//                 placeholder="Enter your name"
//                 className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//               />
//               {formik.touched.name && formik.errors.name && (
//                 <p className="text-red-500 text-sm">{formik.errors.name}</p>
//               )}
//             </div>

//             <div>
//               <label className="block text-sm font-semibold mb-1">Area (Location)</label>
//               <input
//                 type="text"
//                 name="area"
//                 value={formik.values.area}
//                 onChange={formik.handleChange}
//                 onBlur={formik.handleBlur}
//                 placeholder="Enter your area"
//                 className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//               />
//               {formik.touched.area && formik.errors.area && (
//                 <p className="text-red-500 text-sm">{formik.errors.area}</p>
//               )}
//             </div>

//             <div>
//               <label className="block text-sm font-semibold mb-1">Mobile</label>
//               <input
//                 type="tel"
//                 name="mobile"
//                 value={formik.values.mobile}
//                 onChange={handleMobileChange}
//                 onBlur={formik.handleBlur}
//                 placeholder="Enter mobile number"
//                 className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//               />
//               {formik.touched.mobile && formik.errors.mobile && (
//                 <p className="text-red-500 text-sm">{formik.errors.mobile}</p>
//               )}
//             </div>

//             <div>
//               <label className="block text-sm font-semibold mb-1">WhatsApp</label>
//               <label className="text-sm block mb-1">
//                 <input
//                   type="checkbox"
//                   checked={copyToWhatsapp}
//                   onChange={handleCopyCheckbox}
//                   className="mr-2"
//                 />
//                 Same as mobile number
//               </label>
//               <input
//                 type="tel"
//                 name="whatsapp"
//                 value={formik.values.whatsapp}
//                 onChange={formik.handleChange}
//                 onBlur={formik.handleBlur}
//                 placeholder="Enter WhatsApp number"
//                 className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//               />
//               {formik.touched.whatsapp && formik.errors.whatsapp && (
//                 <p className="text-red-500 text-sm">{formik.errors.whatsapp}</p>
//               )}
//             </div>

//             <div className="md:col-span-2">
//               <label className="block text-sm font-semibold mb-1">Email</label>
//               <input
//                 type="email"
//                 name="email"
//                 value={formik.values.email}
//                 onChange={formik.handleChange}
//                 onBlur={formik.handleBlur}
//                 placeholder="Enter your email"
//                 className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
//               />
//               {formik.touched.email && formik.errors.email && (
//                 <p className="text-red-500 text-sm">{formik.errors.email}</p>
//               )}
//             </div>
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="bg-[#65a946] text-white py-2 px-6 rounded-md hover:bg-[#578d3e] transition-all disabled:opacity-60"
//           >
//             {loading ? "Sending..." : "Register Now"}
//           </button>

//           {success && (
//             <p className="text-green-600 font-medium text-sm mt-2">
//               Registration submitted successfully!
//             </p>
//           )}
//           {error && (
//             <p className="text-red-600 font-medium text-sm mt-2">{error}</p>
//           )}
//         </form>
//       </div>
//     </div>
//   );
// }

// export default RegisterNow;

"use client";

import Image from "next/image";
import React, { useState } from "react";
import TeamImage from "/public/contactAndRegisterSection/teamImage.png";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";

function RegisterNow() {
  const [copyToWhatsapp, setCopyToWhatsapp] = useState(false);
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      name: "",
      area: "",
      mobile: "",
      whatsapp: "",
      email: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      area: Yup.string().required("Area is required"),
      mobile: Yup.string()
        .matches(/^\d{10}$/, "Mobile must be 10 digits")
        .required("Mobile is required"),
      whatsapp: Yup.string()
        .matches(/^\d{10}$/, "WhatsApp must be 10 digits")
        .required("WhatsApp is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
    }),
    onSubmit: async (values, { resetForm, setSubmitting }) => {
      const toastId = toast.loading("Submitting your registration...");

      const payload = {
        customername: values.name,
        email: values.email,
        message: `
          Area: ${values.area}<br/>
          Mobile: ${values.mobile}<br/>
          WhatsApp: ${values.whatsapp}
        `,
      };

      try {
        const res = await fetch("/api/registeremail", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();

        if (data.success) {
          toast.update(toastId, {
            render: "Registration submitted successfully!",
            type: "success",
            isLoading: false,
            autoClose: 3000,
          });
          resetForm();
          setCopyToWhatsapp(false);
          setTimeout(() => {
            router.back();
          }, 3000);
        } else {
          throw new Error("Failed to send email");
        }
      } catch (error) {
        toast.update(toastId, {
          render: "Failed to send your registration. Please try again.",
          type: "error",
          isLoading: false,
          autoClose: 3000,
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    formik.setFieldValue("mobile", value);
    if (copyToWhatsapp) formik.setFieldValue("whatsapp", value);
  };

  const handleCopyCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setCopyToWhatsapp(checked);
    if (checked) {
      formik.setFieldValue("whatsapp", formik.values.mobile);
    } else {
      formik.setFieldValue("whatsapp", "");
    }
  };

  return (
    <div className="flex bg-[#f5f5f5] px-4 lg:px-24 flex-col lg:flex-row">
      <div className="lg:w-[50%] justify-center items-center flex mb-6 md:mb-0">
        <Image src={TeamImage} alt="team image" height={600} width={600} />
      </div>
      <div className="py-10 px-5 md:px-20 lg:w-[50%]" id="register">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-[#202555] mb-6">
          Register to Shop Online
        </h2>
        <form
          onSubmit={formik.handleSubmit}
          className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter your name"
                className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
              />
              {formik.touched.name && formik.errors.name && (
                <p className="text-red-500 text-sm">{formik.errors.name}</p>
              )}
            </div>

            {/* Area */}
            <div>
              <label className="block text-sm font-semibold mb-1">
                Area (Location)
              </label>
              <input
                type="text"
                name="area"
                value={formik.values.area}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter your area"
                className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
              />
              {formik.touched.area && formik.errors.area && (
                <p className="text-red-500 text-sm">{formik.errors.area}</p>
              )}
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-sm font-semibold mb-1">Mobile</label>
              <input
                type="tel"
                name="mobile"
                value={formik.values.mobile}
                onChange={handleMobileChange}
                onBlur={formik.handleBlur}
                placeholder="Enter mobile number"
                className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
              />
              {formik.touched.mobile && formik.errors.mobile && (
                <p className="text-red-500 text-sm">{formik.errors.mobile}</p>
              )}
            </div>

            {/* WhatsApp */}
            <div>
              <label className="block text-sm font-semibold mb-1">
                WhatsApp
              </label>
              <input
                type="tel"
                name="whatsapp"
                value={formik.values.whatsapp}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter WhatsApp number"
                className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
              />
              {formik.touched.whatsapp && formik.errors.whatsapp && (
                <p className="text-red-500 text-sm">{formik.errors.whatsapp}</p>
              )}
            </div>

            {/* Email */}
            <div className="md:col-span-2">
                          <div>
              <label className="text-sm block mb-3">
                <input
                  type="checkbox"
                  checked={copyToWhatsapp}
                  onChange={handleCopyCheckbox}
                  className="mr-2"
                />
                My WhatsApp and mobile number are the same.
              </label>
            </div>
              <label className="block text-sm font-semibold mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter your email"
                className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#65a946]"
              />
              {formik.touched.email && formik.errors.email && (
                <p className="text-red-500 text-sm">{formik.errors.email}</p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="bg-[#65a946] text-white py-2 px-6 rounded-md hover:bg-[#578d3e] transition-all disabled:opacity-60"
          >
            {formik.isSubmitting ? "Sending..." : "Register Now"}
          </button>
        </form>
      </div>
      {/* <ToastContainer position="top-right" /> */}
    </div>
  );
}

export default RegisterNow;
