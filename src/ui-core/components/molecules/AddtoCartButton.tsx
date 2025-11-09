import { useCartContext } from "@/context/CartContext";
import { Product } from "@/utils/products";
import { useRouter } from "next/navigation";
import { FaShoppingCart } from "react-icons/fa";

interface AddtoCartButtonProps {
  product: any;
  packs: number;
  qty: number;
}

function AddtoCartButton({ product, packs, qty }: AddtoCartButtonProps) {
  const router = useRouter();
  const { addItemToCart } = useCartContext();

  const addToCartHandler = () => {
    // console.log("PRODUCT :", product);
    let cartItem = {
      id: product.id,
      name: product.name,
      description: product.description,
      image: product.images[0],
      category: product.category,
      packs: product.packSize,
      qty: product.quantity,
    };
    addItemToCart(cartItem);
    // router.back();
  };

  return (
    <div
      className="flex items-center justify-center hover:bg-green-600 gap-2 bg-green-500 px-4 py-2 text-white w-[50%] rounded-lg cursor-pointer"
      onClick={addToCartHandler}
    >
      <FaShoppingCart className="text-xl" /> Add to Cart
    </div>
  );
}

export default AddtoCartButton;
