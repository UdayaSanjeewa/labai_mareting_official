// app/filtered/[searchText]/page.tsx

import Image from "next/image";
import { FaStar } from "react-icons/fa";
import Link from "next/link";
import { products } from "@/utils/products"; // Adjust the path as needed
import ProductCard from "@/ui-core/components/organisms/ProductCard"; // adjust path if different

interface PageProps {
  params: {
    searchText: string;
  };
}

export default function FilteredPage({ params }: PageProps) {
  const searchTerm = decodeURIComponent(params.searchText).toLowerCase();

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm)
  );

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50">
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-6">
          Showing results for:{" "}
          <span className="text-green-600">
            {decodeURIComponent(params.searchText)}
          </span>
        </h1>

        {/* {filteredProducts.length === 0 ? (
          <p className="text-gray-500">No products found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Link key={product.id} href={`/product-details/${product.id}`}>
                <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-4">
                  <div className="relative w-full h-48 mb-4">
                    <Image
                      src={Array.isArray(product.image) ? product.image[0] : product.image}
                      alt={product.name}
                      layout="fill"
                      objectFit="contain"
                      className="rounded"
                    />
                  </div>
                  <h3 className="text-md font-semibold">{product.name}</h3>
                  <p className="text-sm text-gray-600">{product.description}</p>
                  <p className="text-red-600 text-lg font-bold mt-1">
                    Rs. {product.price.toLocaleString()}
                  </p>
                  <div className="flex items-center text-sm mt-1 text-yellow-500">
                    {Array.from({ length: 5 }, (_, i) => (
                      <FaStar
                        key={i}
                        className={
                          i < Math.floor(product.rating)
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }
                      />
                    ))}
                    <span className="ml-2 text-gray-500">{product.sold} sold</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )} */}
        {filteredProducts.length === 0 ? (
          <p className="text-gray-500">No products found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
