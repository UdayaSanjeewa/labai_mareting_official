import React from 'react';
import { products } from '@/utils/products'; // Adjust path if needed
import ProductDetails from '@/ui-core/layouts/ProductDetails'; // Adjust path if needed

interface PageProps {
  params: {
    id: string;
  };
}

const Page = ({ params }: PageProps) => {
  const productId = parseInt(params.id);
  const found = products.find(p => p.id === productId);

  if (!found) {
    return <div className="text-red-500 text-lg">Product not found.</div>;
  }

  // Adjusting product object to match the ProductDetails interface
  const product = {
    id: found.id,
    name: found.name,
    images: found.image.map(img => ({ url: img })),
    description: found.description,
    category: found.category,
    seller: 'Wijaya Tea', // Static seller
    medicalValues: found.medicalValues,
    ingredients: found.ingredients,
    rating: found.rating,
    sold: found.sold,
    packs: found.packs, // Adding packs to the product model
    backToLink: '/products'
  };

  return <ProductDetails product={product} />;
};

export default Page;
