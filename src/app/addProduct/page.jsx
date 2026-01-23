"use client";

import React, { useState } from "react";
import Swal from "sweetalert2";

export default function Page() {
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    email: "",
    description: "",
    category: "",
    brand: "",
    sku: "",
    photoUrl: "",
    gallery: [],
    created_at: "",
    available: 0,
    stock_status: "",
    original_price: 0,
    price: 0,
    warranty: "",
    featured: false,
  });

  const [galleryInput, setGalleryInput] = useState("");

  const addGalleryImage = () => {
    if (galleryInput.trim() !== "") {
      setFormData((prev) => ({
        ...prev,
        gallery: [...prev.gallery, galleryInput.trim()],
      }));
      setGalleryInput("");
    }
  };

  const removeGalleryImage = (indexToRemove) => {
    setFormData((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((_, index) => index !== indexToRemove),
    }));
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "name") {
      setFormData({
        ...formData,
        name: value,
        slug: value
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-"),
      });
    } else {
      setFormData({
        ...formData,
        [name]: type === "checkbox" ? checked : value,
      });
    }
  };

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      created_at: formData.created_at
        ? new Date(formData.created_at).toISOString()
        : new Date().toISOString(),
      available: Number(formData.available),
      original_price: Number(formData.original_price),
      price: Number(formData.price),
    };

    try {
      const res = await fetch(
        "https://smart-choice-shop-server-side.vercel.app/products",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      const result = await res.json();

      if (result.success) {
        Swal.fire("Success!", "Product added successfully.", "success");

        // Reset form
        setFormData({
          name: "",
          slug: "",
          email: "",
          description: "",
          category: "",
          brand: "",
          sku: "",
          photoUrl: "",
          gallery: [],
          created_at: "",
          available: 0,
          stock_status: "",
          original_price: 0,
          price: 0,
          warranty: "",
          featured: false,
        });
      } else {
        Swal.fire("Error!", "Failed to add product.", "error");
      }
    } catch (error) {
      console.error(error);
      Swal.fire("Error!", "Server error.", "error");
    }
  };

  return (
    <div className="max-w-7xl mx-auto bg-white shadow-lg p-6 mt-16 mb-20 rounded-xl border border-gray-100">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Add New Product
      </h2>

      <form
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
        onSubmit={handleSubmit}
      >
        {/* Product Name */}
        <div className="flex flex-col">
          <label className="font-semibold text-sm mb-1">Product Name</label>
          <input
            type="text"
            name="name"
            placeholder="e.g. Wireless Headphones"
            className="input input-bordered w-full"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Slug */}
        <div className="flex flex-col">
          <label className="font-semibold text-sm mb-1">
            Slug (Auto-generated)
          </label>
          <input
            type="text"
            name="slug"
            className="input input-bordered bg-gray-50 text-gray-500"
            value={formData.slug}
            readOnly
          />
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label className="font-semibold text-sm mb-1">Seller Email</label>
          <input
            type="email"
            name="email"
            placeholder="seller@example.com"
            className="input input-bordered w-full"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Category */}
        <div className="flex flex-col">
          <label className="font-semibold text-sm mb-1">Category</label>
          <input
            type="text"
            name="category"
            placeholder="Electronics / Grocery"
            className="input input-bordered w-full"
            value={formData.category}
            onChange={handleChange}
            required
          />
        </div>

        {/* Brand */}
        <div className="flex flex-col">
          <label className="font-semibold text-sm mb-1">Brand</label>
          <input
            type="text"
            name="brand"
            placeholder="Apple / Samsung"
            className="input input-bordered w-full"
            value={formData.brand}
            onChange={handleChange}
          />
        </div>

        {/* SKU */}
        <div className="flex flex-col">
          <label className="font-semibold text-sm mb-1">SKU</label>
          <input
            type="text"
            name="sku"
            placeholder="PROD-1001"
            className="input input-bordered w-full"
            value={formData.sku}
            onChange={handleChange}
          />
        </div>

        {/* Description */}
        <div className="flex flex-col md:col-span-2">
          <label className="font-semibold text-sm mb-1">Description</label>
          <textarea
            name="description"
            placeholder="Describe your product in detail..."
            className="textarea textarea-bordered h-24"
            value={formData.description}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        {/* Main Image */}
        <div className="flex flex-col">
          <label className="font-semibold text-sm mb-1">Main Image URL</label>
          <input
            type="text"
            name="photoUrl"
            placeholder="https://example.com/image.jpg"
            className="input input-bordered w-full"
            value={formData.photoUrl}
            onChange={handleChange}
            required
          />
        </div>

        {/* --- DYNAMIC GALLERY SECTION --- */}
        <div className="flex flex-col">
          <label className="font-semibold text-sm mb-1">
            Add Gallery Images
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Paste image URL and click Add"
              className="input input-bordered flex-1"
              value={galleryInput}
              onChange={(e) => setGalleryInput(e.target.value)}
            />
            <button
              type="button"
              onClick={addGalleryImage}
              className="btn btn-neutral"
            >
              Add
            </button>
          </div>

          {/* Gallery Preview List */}
          <div className="flex flex-wrap gap-2 mt-3 p-2 bg-gray-50 rounded-lg min-h-[50px]">
            {formData.gallery.length > 0 ? (
              formData.gallery.map((url, index) => (
                <div key={index} className="relative group w-16 h-16">
                  <img
                    src={url}
                    alt="preview"
                    className="w-full h-full object-cover rounded border"
                  />
                  <button
                    type="button"
                    onClick={() => removeGalleryImage(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ✕
                  </button>
                </div>
              ))
            ) : (
              <span className="text-xs text-gray-400 italic">
                No gallery images added.
              </span>
            )}
          </div>
        </div>

        {/* Date */}
        <div className="flex flex-col">
          <label className="font-semibold text-sm mb-1">Created Date</label>
          <input
            type="date"
            name="created_at"
            className="input input-bordered w-full"
            value={formData.created_at}
            onChange={handleChange}
            required
          />
        </div>

        {/* Stock */}
        <div className="flex flex-col">
          <label className="font-semibold text-sm mb-1">
            Available Quantity
          </label>
          <input
            type="number"
            name="available"
            min={0}
            className="input input-bordered w-full"
            value={formData.available}
            onChange={handleChange}
            required
          />
        </div>

        {/* Stock Status */}
        <div className="flex flex-col">
          <label className="font-semibold text-sm mb-1">Stock Status</label>
          <select
            name="stock_status"
            className="select select-bordered w-full"
            value={formData.stock_status}
            onChange={handleChange}
            required
          >
            <option value="">Select option</option>
            <option value="IN STOCK">IN STOCK</option>
            <option value="STOCK OUT">STOCK OUT</option>
          </select>
        </div>

        {/* Pricing */}
        <div className="flex flex-col">
          <label className="font-semibold text-sm mb-1">
            Original Price ($)
          </label>
          <input
            type="number"
            name="original_price"
            min={0}
            className="input input-bordered w-full"
            value={formData.original_price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="font-semibold text-sm mb-1">
            Discount Price ($)
          </label>
          <input
            type="number"
            name="price"
            min={0}
            className="input input-bordered w-full"
            value={formData.price}
            onChange={handleChange}
          />
        </div>

        {/* Warranty */}
        <div className="flex flex-col">
          <label className="font-semibold text-sm mb-1">Warranty</label>
          <input
            type="text"
            name="warranty"
            placeholder="e.g. 1 Year Brand Warranty"
            className="input input-bordered w-full"
            value={formData.warranty}
            onChange={handleChange}
          />
        </div>

        {/* Featured */}
        <div className="flex items-center gap-2 md:col-span-1 mt-4">
          <input
            type="checkbox"
            name="featured"
            id="featured"
            className="checkbox checkbox-primary"
            checked={formData.featured}
            onChange={handleChange}
          />
          <label
            htmlFor="featured"
            className="font-semibold text-sm cursor-pointer"
          >
            Mark as Featured Product
          </label>
        </div>

        {/* Submit */}
        <div className="md:col-span-2 mt-6">
          <button type="submit" className="btn btn-primary w-full shadow-lg">
            Add Product to Store
          </button>
        </div>
      </form>
    </div>
  );
}
