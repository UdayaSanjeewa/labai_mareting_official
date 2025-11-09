"use client";

import { useCartContext } from "@/context/CartContext";
import Image from "next/image";
import { useEffect, useState } from "react";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { cart, clearCart, incrementQty, decrementQty, removeItemFromCart } =
    useCartContext();
    const router = useRouter();

    useEffect(()=>{
      router.refresh();
    }, [cart]);

  const total = cart.reduce(
    (acc: number, item: any) => acc + item.price * item.qty,
    0
  );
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
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      address: "",
      mobile: "",
      whatsapp: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      if (!cart || cart.length === 0) {
        toast.error("Your cart is empty.");
        return;
      }

      const payload = {
        customer: values,
        cartItems: cart.map((item: any) => ({
          id: item.id,
          name: item.name,
          packSize: item.packSize,
          price: item.price,
          quantity: item.qty,
        })),
        totalPrice: total,
      };

      const loadingToast = toast.loading("Sending your order...");
      try {
        await axios.post("/api/cartordermail", payload);
        toast.update(loadingToast, {
          render: "Order submitted successfully!",
          type: "success",
          isLoading: false,
          autoClose: 2000,
        });

        clearCart(); // ✅ Clear cart after success

        formik.resetForm(); // ✅ Reset customer form (optional)
      } catch (err) {
        toast.update(loadingToast, {
          render: "Failed to send order.",
          type: "error",
          isLoading: false,
          autoClose: 3000,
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

  if (!cart || cart.length === 0) {
    return (
      <div className="p-10 text-center text-2xl font-semibold">
        Your cart is empty 🛒
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      {/* <ToastContainer /> */}
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      <div className="space-y-6 mb-10">
        {cart.map((item: any, index: number) => (
          <div
            key={`${item.id}-${item.packSize}-${index}`}
            className="flex items-center justify-between flex-wrap gap-4 border-b pb-4"
          >
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <Image
                src={item.image}
                alt={item.name}
                width={100}
                height={100}
                className="rounded object-contain"
              />
              <div>
                {/* <h2 className="text-lg font-semibold">
                  {item.name} (Qty: {item.qty})
                </h2> */}
                <h2 className="text-lg font-semibold">{item.name}</h2>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    type="button"
                    onClick={() => decrementQty(item)}
                    className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    -
                  </button>
                  <span className="min-w-[24px] text-center">{item.qty}</span>
                  <button
                    type="button"
                    onClick={() => incrementQty(item)}
                    className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>

                <p className="text-sm text-gray-500">
                  {item.packSize} – Rs. {item.price}
                </p>
              </div>
            </div>
            {/* <div className="text-lg font-medium w-24 text-center">
              Rs. {item.price * item.qty}
            </div> */}
            <div className="flex flex-col items-center gap-2">
              <div className="text-lg font-medium text-center">
                Rs. {item.price * item.qty}
              </div>
              <button
                type="button"
                onClick={() => removeItemFromCart(item)}
                className="text-white text-sm bg-red-600 rounded-lg py-1 px-3 hover:bg-red-500 transition-all duration-300 cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-8 text-right text-2xl font-bold">
        <p className="text-gray-600 text-sm">Discount : Rs. 200.00</p>
        <h2>Total : Rs. {total}</h2>
      </div>

      <div className="p-6 border rounded shadow-md bg-gray-50">
        <h3 className="text-xl font-bold mb-4">Customer Details</h3>
        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <input
            name="name"
            placeholder="Full Name"
            className="w-full px-4 py-2 border rounded"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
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
            onBlur={formik.handleBlur}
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
            onBlur={formik.handleBlur}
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
            onBlur={formik.handleBlur}
          />
          {formik.touched.whatsapp && formik.errors.whatsapp && (
            <p className="text-red-500 text-sm">{formik.errors.whatsapp}</p>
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
  );
}
