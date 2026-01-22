"use client";

import Link from "next/link";
import React from "react";

export default function ProductCard({ product }) {
  const discount =
    product.original_price && product.price
      ? Math.round(
          ((product.price - product.original_price) /
            product.original_price) *
            100
        )
      : 0;

  return (
    <div className="bg-white rounded-[28px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition flex flex-col h-full">

      {/* Image Section */}
      <div className="relative bg-[#F8F9FA] px-6 pt-10 pb-8 flex justify-center">

        {/* Discount Badge */}
        {discount > 0 && (
          <div className="absolute top-0 right-0 bg-[#0091D5] text-white px-4 py-2 rounded-bl-[18px] text-center leading-tight">
            <span className="text-lg font-bold">{discount}%</span>
            <br />
            <span className="text-[10px] tracking-wider">OFF</span>
          </div>
        )}

        {/* Featured */}
        {product.featured && (
          <span className="absolute top-3 left-3 bg-black text-white text-[10px] px-3 py-1 rounded-full">
            Featured
          </span>
        )}

        <img
          src={product.photoUrl}
          alt={product.name}
          className="h-44 object-contain"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">

        {/* Brand */}
        <p className="text-xs text-gray-400 mb-1">{product.brand}</p>

        {/* Name */}
        <h2 className="text-[15px] font-semibold text-gray-800 leading-snug line-clamp-2 mb-3">
          {product.name}
        </h2>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-bold text-black">
            ৳{product.price}
          </span>
          {product.original_price && (
            <span className="text-sm text-gray-400 line-through">
              ৳{product.original_price}
            </span>
          )}
        </div>

        {/* Stock */}
        <span
          className={`text-xs font-medium mb-4 ${
            product.available > 0
              ? "text-green-600"
              : "text-red-500"
          }`}
        >
          {product.stock_status}
        </span>

        {/* Button */}
        <div className="mt-auto">
          <Link href={`/products/${product._id}`}>
            <button className="w-full rounded-full bg-black text-white py-2 text-sm font-medium hover:bg-gray-800 transition">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
