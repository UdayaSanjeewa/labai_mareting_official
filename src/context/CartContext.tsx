"use client";

import { Product } from "@/utils/products";
import { CartProduct } from "@/utils/types/CartProduct";
import React, { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

interface CartItem extends Product {
  qty: number;
}

const CartContext = createContext<any>(undefined);

export const CartWrapper = ({ children }: { children: React.ReactNode }) => {
  let [cart, setCart] = useState<CartItem[]>([]);
  let [totalAmount, setTotalAmount] = useState(0);
  let cartLength = cart.length;

  useEffect(() => {
    cartLength = cart.length;
  }, [cart]);

  useEffect(() => {
    setCartToState();
  }, []);

  //   Function : Cart set to state of Local Storage
  const setCartToState = async () => {
    await setCart(
      localStorage.getItem("cartItems")
        ? JSON.parse(localStorage.getItem("cartItems") as string)
        : []
    );
  };

  // const addItemToCart = async (cartItem: any) => {
  //   const existsItemIndex = cart.findIndex((item) => item.id === cartItem?.id);

  //   if (existsItemIndex >= 0) {
  //     // If already in cart, increment by the selected quantity
  //     cart[existsItemIndex].qty += cartItem.quantity || 1;
  //   } else {
  //     // Add new item with selected quantity
  //     const buildItem = await { ...cartItem, qty: cartItem.quantity || 1 };
  //     await cart.push(buildItem);
  //   }

  //   await localStorage.setItem("cartItems", JSON.stringify(cart));
  //   setCartToState();
  //   // toast.success("Added to Cart");
  // };

  const addItemToCart = async (cartItem: any) => {
    const existsItemIndex = cart.findIndex((item) => item.id === cartItem?.id);
    let updatedCart;

    if (existsItemIndex >= 0) {
      // If already in cart, increment by selected quantity
      updatedCart = cart.map((item, index) =>
        index === existsItemIndex
          ? { ...item, qty: item.qty + (cartItem.quantity || 1) }
          : item
      );
    } else {
      // Add new item
      const buildItem = { ...cartItem, qty: cartItem.quantity || 1 };
      updatedCart = [...cart, buildItem];
    }

    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    setCart(updatedCart); // ✅ Triggers re-render
  };

  // const removeItemFromCart = async (product: any) => {
  //   let filteredItems = cart?.filter((item: any) => item?.id !== product?.id);
  //   cart = filteredItems;
  //   let stringArray = JSON.stringify(cart);
  //   localStorage.setItem("cartItems", stringArray);
  //   setCartToState();
  //   toast.success("Removed from Cart");
  // };

  const removeItemFromCart = async (product: any) => {
    const updatedCart = cart.filter((item) => item.id !== product.id);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    setCart(updatedCart);
    toast.success("Removed from Cart");
  };

  const incrementQty = async (product: any) => {
    let existsItemIndex = cart?.findIndex(
      (item: any) => item.id === product?.id
    );
    if (existsItemIndex >= 0) {
      cart[existsItemIndex].qty += 1;
      let stringArray = JSON.stringify(cart);
      localStorage.setItem("cartItems", stringArray);
    }
    // calculateTotalAmount();
    setCartToState();
  };

  const decrementQty = async (product: any) => {
    const existsItemIndex = cart.findIndex((item) => item.id === product.id);
    if (existsItemIndex >= 0) {
      cart[existsItemIndex].qty -= 1;

      if (cart[existsItemIndex].qty <= 0) {
        cart.splice(existsItemIndex, 1); // remove item if qty is zero
      }

      localStorage.setItem("cartItems", JSON.stringify(cart));
      setCartToState();
    }
  };

  const clearCart = async () => {
    cart = [];
    let stringArray = JSON.stringify(cart);
    localStorage.setItem("cartItems", stringArray);
    setCartToState();
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addItemToCart,
        removeItemFromCart,
        incrementQty,
        decrementQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCartContext() {
  return useContext(CartContext);
}
