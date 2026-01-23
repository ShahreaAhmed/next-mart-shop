import dayjs from "dayjs";
import {
  Star,
  Heart,
  ShoppingCart,
  Shuffle,
  ShieldCheck,
  Zap,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

export default async function Page({ params }) {
  const { product_id } = await params;

  // Data Fetching
  const res = await fetch(
    `https://smart-choice-shop-server-side.vercel.app/next-mart-shop/${product_id}`,
    { cache: "no-store" },
  );
  const data = await res.json();

  if (!data.success || !data.result) {
    return (
      <div className="flex flex-col justify-center items-center h-[60vh] text-gray-400">
        <h2 className="text-2xl font-semibold mb-2">Product Not Found</h2>
        <p>The product you are looking for does not exist.</p>
      </div>
    );
  }

  const product = data.result;

  // Discount Calculation
  const discount =
    product.original_price > product.price
      ? Math.round(
          ((product.original_price - product.price) / product.original_price) *
            100,
        )
      : 0;

  return (
    <div className="bg-gray-50 min-h-screen py-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb - Clean & Minimal */}
        <nav className="flex items-center text-sm text-gray-500 mb-8 overflow-x-auto whitespace-nowrap">
          <span className="hover:text-gray-900 cursor-pointer transition">
            Home
          </span>
          <span className="mx-2">/</span>
          <span className="hover:text-gray-900 cursor-pointer transition capitalize">
            {product.category}
          </span>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium truncate max-w-[200px]">
            {product.name}
          </span>
        </nav>

        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
          {/* LEFT COLUMN - Sticky Image Section */}
          <div className="product-gallery lg:sticky lg:top-24 self-start">
            <div className="relative overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-sm aspect-square flex items-center justify-center group">
              {/* Badges */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                {product.featured && (
                  <span className="bg-black text-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-md">
                    Featured
                  </span>
                )}
                {discount > 0 && (
                  <span className="bg-red-500 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-md">
                    -{discount}%
                  </span>
                )}
              </div>

              <img
                src={product.photoUrl || product.image}
                alt={product.name}
                className="w-full h-full object-contain p-8 transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>

            {/* Thumbnail Grid */}
            {product.gallery?.length > 0 && (
              <div className="grid grid-cols-4 gap-4 mt-6">
                <div className="aspect-square rounded-xl border-2 border-black p-1 cursor-pointer">
                  <img
                    src={product.photoUrl}
                    className="w-full h-full object-cover rounded-lg"
                    alt="Main"
                  />
                </div>
                {product.gallery.map((img, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-xl border border-transparent bg-white hover:border-gray-300 p-1 cursor-pointer transition"
                  >
                    <img
                      src={img}
                      className="w-full h-full object-cover rounded-lg"
                      alt={`Gallery ${i}`}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN - Product Details */}
          <div className="mt-10 lg:mt-0 flex flex-col h-full">
            {/* Header Info */}
            <div>
              <h2 className="text-sm font-bold text-indigo-600 tracking-wide uppercase mb-2">
                {product.brand}
              </h2>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight mb-4">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      fill={i < 4 ? "currentColor" : "none"}
                      className="mr-0.5"
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500 border-l pl-4 border-gray-300">
                  <span className="font-semibold text-gray-900">4.8</span> (120
                  Reviews)
                </span>
                <span
                  className={`text-sm font-medium px-2.5 py-0.5 rounded-full ${
                    product.stock_status === "IN STOCK"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {product.stock_status}
                </span>
              </div>
            </div>

            {/* Pricing */}
            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-5xl font-bold text-gray-900 font-serif">
                ${product.price}
              </span>
              {discount > 0 && (
                <div className="flex flex-col">
                  <span className="text-lg text-gray-400 line-through">
                    ${product.original_price}
                  </span>
                  <span className="text-xs text-red-500 font-semibold">
                    Save ${(product.original_price - product.price).toFixed(2)}
                  </span>
                </div>
              )}
            </div>

            <div className="h-px bg-gray-200 w-full mb-8" />

            {/* Description Excerpt */}
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              {product.description.length > 150
                ? product.description.substring(0, 150) + "..."
                : product.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button className="flex-1 bg-gray-900 hover:bg-black text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-3">
                <ShoppingCart size={20} />
                Add to Cart
              </button>

              <div className="flex gap-4">
                <button
                  className="p-4 rounded-xl border border-gray-200 hover:border-gray-900 hover:bg-gray-50 text-gray-700 transition duration-300"
                  title="Add to Wishlist"
                >
                  <Heart size={20} />
                </button>
                <button
                  className="p-4 rounded-xl border border-gray-200 hover:border-gray-900 hover:bg-gray-50 text-gray-700 transition duration-300"
                  title="Compare"
                >
                  <Shuffle size={20} />
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-8">
              <div className="flex items-start gap-3">
                <Zap className="text-amber-500 shrink-0" size={20} />
                <div>
                  <h4 className="font-semibold text-sm text-gray-900">
                    Fast Delivery
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    1-3 days express shipping
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="text-emerald-500 shrink-0" size={20} />
                <div>
                  <h4 className="font-semibold text-sm text-gray-900">
                    Secure Payment
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    100% secure checkout
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw className="text-blue-500 shrink-0" size={20} />
                <div>
                  <h4 className="font-semibold text-sm text-gray-900">
                    Free Returns
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">Within 30 days</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-purple-500 shrink-0" size={20} />
                <div>
                  <h4 className="font-semibold text-sm text-gray-900">
                    Genuine Product
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    Sourced directly from brand
                  </p>
                </div>
              </div>
            </div>

            {/* Meta Info */}
            <div className="mt-auto pt-6 border-t border-gray-100 text-sm text-gray-500 space-y-2">
              <div className="flex justify-between">
                <span>SKU</span>
                <span className="font-medium text-gray-900">
                  {product.sku || "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Category</span>
                <span className="font-medium text-gray-900 capitalize">
                  {product.category}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Added On</span>
                <span className="font-medium text-gray-900">
                  {dayjs(product.created_at).format("MMM DD, YYYY")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* LONG DESCRIPTION & SPECS SECTION */}
        <div className="mt-20">
          <div className="border-b border-gray-200 mb-8">
            <div className="flex gap-8">
              <button className="pb-4 border-b-2 border-gray-900 font-bold text-gray-900 text-lg">
                Description
              </button>
              <button className="pb-4 border-b-2 border-transparent font-medium text-gray-500 hover:text-gray-800 text-lg transition">
                Specifications
              </button>
              <button className="pb-4 border-b-2 border-transparent font-medium text-gray-500 hover:text-gray-800 text-lg transition">
                Reviews
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 text-gray-600 leading-8 space-y-6">
              <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-gray-900 first-letter:mr-3 float-left">
                {product.description.charAt(0)}
              </p>
              <p>{product.description.slice(1)}</p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>

            {/* Right Side Specs Summary */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-fit">
              <h3 className="font-bold text-gray-900 mb-4 text-lg">
                Key Highlights
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                  Premium {product.brand} build quality
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                  {product.available} units currently in stock
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                  Official {product.warranty || "Standard"} Warranty
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
