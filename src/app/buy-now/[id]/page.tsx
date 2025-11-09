// File: app/products/[id]/buy-now/page.tsx
import { products } from '@/utils/products'; // Adjust path if needed
import BuyNowContent from '../../../ui-core/layouts/BuyNowContent'; // Relative to this directory
import { notFound } from 'next/navigation';

interface PageProps {
  params: {
    id: string;
  };
}

export default function Page({ params }: PageProps) {
  const productId = parseInt(params.id);
  const found = products.find(p => p.id === productId);

  if (!found) {
    notFound();
  }

  const product = {
    id: productId,
    name: found.name,
    images: found.image.map(img => ({ url: img })),
    description: found.description,
    category: found.category,
    seller: 'Wijaya Tea',
    medicalValues: found.medicalValues,
    ingredients: found.ingredients,
    rating: found.rating,
    sold: found.sold,
    packs: found.packs,
    backToLink: '/products'
  };

  return <BuyNowContent product={product} />;
}
