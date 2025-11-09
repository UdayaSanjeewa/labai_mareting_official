"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface Pack {
  size: number;
  price: number;
}

interface Product {
  name: string;
  images: { url: string }[];
  description: string;
  category: string;
  seller: string;
  medicalValues: string;
  ingredients: string;
  rating: number;
  sold: number;
  packs: Pack[];
}

interface Props {
  product: Product;
}

export default function BuyNowContent({ product }: Props) {
  const router = useRouter();
  const [copyToWhatsapp, setCopyToWhatsapp] = useState(false);

  const validationSchema = Yup.object().shape({
    name: Yup.string().required("Full Name is required"),
    address: Yup.string().required("Address is required"),
    mobile: Yup.string()
      .required("Mobile number is required")
      .matches(/^[0-9]{10,15}$/, "Enter a valid mobile number"),
    whatsapp: Yup.string().matches(
      /^[0-9]*$/,
      "WhatsApp number must be digits"
    ),
    selectedPack: Yup.string().required("Pack size is required"),
    quantity: Yup.number()
      .min(1, "Minimum quantity is 1")
      .required("Quantity is required"),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      address: "",
      mobile: "",
      whatsapp: "",
      quantity: 1,
      selectedPack: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      const selectedPackObj = product.packs.find(
        (pack) => pack.size.toString() === values.selectedPack
      );

      if (!selectedPackObj) {
        toast.error("Please select a valid pack size.");
        return;
      }

      const orderPayload = {
        name: values.name,
        address: values.address,
        mobile: values.mobile,
        whatsapp: values.whatsapp,
        quantity: values.quantity,
        packSize:
          selectedPackObj.size >= 1000
            ? `${selectedPackObj.size / 1000}Kg`
            : `${selectedPackObj.size}g`,
        packPrice: selectedPackObj.price,
        productName: product.name,
      };

      const loadingToast = toast.loading("Sending your order...");
      try {
        await axios.post("/api/ordermail", { ...orderPayload, product });
        toast.update(loadingToast, {
          render: "Order submitted successfully!",
          type: "success",
          isLoading: false,
          autoClose: 2000,
          closeOnClick: true,
        });

        setTimeout(() => router.back(), 2000);
      } catch (err) {
        toast.update(loadingToast, {
          render: "Failed to send order. Please try again.",
          type: "error",
          isLoading: false,
          autoClose: 3000,
          closeOnClick: true,
        });
      }
    },
  });

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    formik.handleChange(e);
    if (copyToWhatsapp) {
      formik.setFieldValue("whatsapp", e.target.value);
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setCopyToWhatsapp(checked);
    if (checked) {
      formik.setFieldValue("whatsapp", formik.values.mobile);
    }
  };

  if (!product) return <p className="p-4">Loading product...</p>;

  return (
    <section className="py-10 bg-white">
      {/* <ToastContainer /> */}
      <div className="container max-w-screen-xl px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Product Info */}
          <div>
            <div className="p-3 mb-5 text-center border border-gray-200 rounded shadow-sm">
              <Image
                className="inline-block object-cover"
                src={product.images?.[0]?.url || "/images/default_product.png"}
                alt={product.name}
                width={340}
                height={340}
              />
            </div>
            <h2 className="text-2xl font-semibold mb-2">{product.name}</h2>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <ul className="text-gray-600">
              <li><b>Category:</b> {product.category}</li>
              <li><b>Seller:</b> {product.seller}</li>
              <li><b>Medical Values:</b> {product.medicalValues}</li>
              <li><b>Ingredients:</b> {product.ingredients}</li>
              <li><b>Rating:</b> {product.rating} ⭐ ({product.sold} sold)</li>
            </ul>
          </div>

          {/* Buy Form */}
          <div className="p-6 border rounded shadow-md bg-gray-50">
            <h3 className="text-xl font-bold mb-4">Buy Now</h3>
            <form onSubmit={formik.handleSubmit} className="space-y-4">
              <input
                name="name"
                placeholder="Full Name"
                className="w-full px-4 py-2 border rounded"
                value={formik.values.name}
                onChange={formik.handleChange}
              />
              {formik.touched.name && formik.errors.name && (
                <p className="text-red-500 text-sm">{formik.errors.name}</p>
              )}

              <textarea
                name="address"
                placeholder="Address"
                className="w-full px-4 py-2 border rounded"
                rows={3}
                value={formik.values.address}
                onChange={formik.handleChange}
              />
              {formik.touched.address && formik.errors.address && (
                <p className="text-red-500 text-sm">{formik.errors.address}</p>
              )}

              <input
                type="tel"
                name="mobile"
                placeholder="Mobile Number"
                className="w-full px-4 py-2 border rounded"
                value={formik.values.mobile}
                onChange={handleMobileChange}
              />
              {formik.touched.mobile && formik.errors.mobile && (
                <p className="text-red-500 text-sm">{formik.errors.mobile}</p>
              )}

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="copyMobile"
                  checked={copyToWhatsapp}
                  onChange={handleCheckboxChange}
                  className="w-4 h-4"
                />
                <label htmlFor="copyMobile" className="text-sm text-gray-700">
                  Same as mobile number
                </label>
              </div>

              <input
                type="tel"
                name="whatsapp"
                placeholder="WhatsApp Number"
                className="w-full px-4 py-2 border rounded"
                value={formik.values.whatsapp}
                onChange={formik.handleChange}
              />
              {formik.touched.whatsapp && formik.errors.whatsapp && (
                <p className="text-red-500 text-sm">{formik.errors.whatsapp}</p>
              )}

              <div>
                <label htmlFor="pack" className="block text-sm text-gray-700">
                  Select Pack Size
                </label>
                <select
                  name="selectedPack"
                  id="pack"
                  className="w-full px-4 py-2 border rounded"
                  value={formik.values.selectedPack}
                  onChange={formik.handleChange}
                >
                  <option value="" disabled>Select pack size</option>
                  {product.packs.map((pack) => {
                    const sizeLabel = pack.size >= 1000
                      ? `${pack.size / 1000}Kg`
                      : `${pack.size}g`;
                    return (
                      <option key={pack.size} value={pack.size}>
                        {sizeLabel} - Rs.{pack.price}
                      </option>
                    );
                  })}
                </select>
                {formik.touched.selectedPack && formik.errors.selectedPack && (
                  <p className="text-red-500 text-sm">{formik.errors.selectedPack}</p>
                )}
              </div>

              <input
                type="number"
                name="quantity"
                min={1}
                className="w-full px-4 py-2 border rounded"
                value={formik.values.quantity}
                onChange={formik.handleChange}
              />
              {formik.touched.quantity && formik.errors.quantity && (
                <p className="text-red-500 text-sm">{formik.errors.quantity}</p>
              )}

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
              >
                Submit Order
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
