"use client";

import React, { useState } from "react";
import { products as allProducts } from "@/utils/products"; // Ensure this imports the correct products data
import ProductCard from "@/ui-core/components/organisms/ProductCard";

const SoyaNoodlesPastaPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 8;

  // Filter products by category "soyaNoodlesPasta"
  const soyaNoodlesPasta = allProducts.filter((product) => product.category === "soyaNoodlesPasta");

  // Filter products based on search term
  const filteredProducts = soyaNoodlesPasta.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  // Reset to page 1 on new search
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <main className="flex-1 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
          <h1 className="text-2xl font-bold">Soya Noodles & Pasta</h1>
          <input
            type="text"
            placeholder="Search by product name or brand..."
            className="border rounded-lg px-4 py-2 w-full sm:w-80 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>

        {paginatedProducts.length === 0 ? (
          <p className="text-gray-500">No soya noodles or pasta found.</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination Controls */}
            <div className="flex justify-center items-center mt-6 space-x-4">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-yellow-400 text-white rounded disabled:opacity-50"
              >
                Previous
              </button>
              <span className="text-sm text-gray-600">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-yellow-400 text-white rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default SoyaNoodlesPastaPage;
