"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Search } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";

export default function AllProductPage() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      const res = await fetch(
        "https://next-mart-shop-server-side1.vercel.app/products",
        { cache: "no-store" },
      );
      const data = await res.json();
      setProducts(data);
    }
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="max-w-7xl mx-auto mt-20 px-4 mb-20">
      <h1 className="text-4xl font-semibold text-center mb-12">All Products</h1>

      {/* SEARCH BAR WITH COUNT */}
      <div className="flex justify-between items-center mb-15">
        {/* Search Input */}
        <div className="relative w-full">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search by name or description..."
            className="input input-bordered w-full pl-10 focus:outline-none focus:ring-2 focus:ring-[#000863] focus:border-[#000863]"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Product Count */}
        <div className="ml-4 text-gray-500 text-xl whitespace-nowrap">
          {filteredProducts.length === 1
            ? "1 product found"
            : `(${filteredProducts.length}) products found`}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}

        {filteredProducts.length === 0 && (
          <p className="col-span-4 text-center text-gray-500">
            No products found.
          </p>
        )}
      </div>
    </div>
  );
}
