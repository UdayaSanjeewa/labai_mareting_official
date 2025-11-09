"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { products } from "@/utils/products";
import { toast, ToastContainer } from "react-toastify";
import Image from "next/image";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useCartContext } from "@/context/CartContext";

function AddToCartDetails() {
  const params = useParams();
  const productId = Number(params?.id);
  const { addItemToCart } = useCartContext();
  const router = useRouter();
  const product = products.find((item) => item.id === productId);
  const [added, setAdded] = useState(false);

  const formik = useFormik({
    initialValues: {
      selectedPack: "",
      quantity: 1,
    },
    validationSchema: Yup.object().shape({
      selectedPack: Yup.string().required("Pack size is required"),
      quantity: Yup.number()
        .min(1, "Minimum quantity is 1")
        .required("Quantity is required"),
    }),
    // onSubmit: async (values) => {
    //   const pack = product?.packs.find(
    //     (p) => p.size.toString() === values.selectedPack
    //   );

    //   if (!pack) {
    //     toast.error("Please select a valid pack.");
    //     return;
    //   }

    //   const cartItem = {
    //     id: product?.id,
    //     name: product?.name,
    //     image: product?.image?.[0] || "/images/default_product.png",
    //     price: pack.price,
    //     packSize:
    //       pack.size >= 1000 ? `${pack.size / 1000}Kg` : `${pack.size}g`,
    //     quantity: values.quantity,
    //   };

    //   await addItemToCart(cartItem);
    //   setAdded(true);
    //   toast.success("Product Added to Cart");
    //   setTimeout(() => {
    //     router.push("/products/groceryItems");
    //   }, 2000);
    // },
    onSubmit: async (values) => {
      const pack = product?.packs.find(
        (p) => p.size.toString() === values.selectedPack
      );

      if (!pack) {
        toast.error("Please select a valid pack.");
        return;
      }

      const cartItem = {
        id: product?.id,
        name: product?.name,
        image: product?.image?.[0] || "/images/default_product.png",
        price: pack.price,
        packSize: pack.size >= 1000 ? `${pack.size / 1000}Kg` : `${pack.size}g`,
        quantity: values.quantity,
      };

      await addItemToCart(cartItem);
      setAdded(true);
      toast.success("Product Added to Cart");
    },
  });

  if (!product) {
    return (
      <div className="p-4">
        <h1 className="text-xl font-bold text-red-600">Product not found</h1>
      </div>
    );
  }

  return (
    <section className="py-10 bg-white">
      {/* <ToastContainer /> */}
      <div className="container max-w-screen-xl px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <div className="p-3 mb-5 text-center border border-gray-200 rounded shadow-sm">
              <Image
                className="inline-block object-cover"
                src={product.image?.[0] || "/images/default_product.png"}
                alt={product.name}
                width={340}
                height={340}
              />
            </div>
            <h2 className="text-2xl font-semibold mb-2">{product.name}</h2>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <ul className="text-gray-600">
              <li>
                <b>Category:</b> {product.category}
              </li>
            </ul>
          </div>

          <div className="p-6 border rounded shadow-md bg-gray-50">
            <h3 className="text-xl font-bold mb-4">Add to Cart</h3>
            <form onSubmit={formik.handleSubmit} className="space-y-4">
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
                  <option value="" disabled>
                    Select pack size
                  </option>
                  {product.packs.map((pack) => {
                    const sizeLabel =
                      pack.size >= 1000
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
                  <p className="text-red-500 text-sm">
                    {formik.errors.selectedPack}
                  </p>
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
                className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
              >
                {added ? "Added!" : "Add to Cart"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AddToCartDetails;
