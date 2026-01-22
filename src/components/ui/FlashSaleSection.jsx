"use client";

import Image from "next/image";

export default function FlashSaleSection() {
  return (
    <div className="bg-white py-12 ">
    <section className="max-w-7xl mx-auto bg-gradient-to-r from-[#F5FBFF] to-[#EEF7FF] rounded-2xl p-5 md:py-10 flex flex-col lg:flex-row justify-between gap-6">
      
      {/* LEFT CONTENT */}
      <div className="flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 bg-red-500 rounded-full"></span>
            <h2 className="text-xl font-bold text-gray-900">
              FLASH SALE
            </h2>
          </div>

          <p className="text-gray-600 max-w-md">
            Limited time offer! Grab these exclusive discounts before they vanish.
          </p>
        </div>

        {/* TIMER */}
        <div className="flex gap-4 mt-6">
          {[
            { value: "08", label: "HOURS" },
            { value: "42", label: "MINS" },
            { value: "15", label: "SECS" },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl px-4 py-3 text-center shadow-sm"
            >
              <p className="text-xl font-bold text-blue-600">
                {item.value}
              </p>
              <span className="text-xs text-gray-500">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT PRODUCTS */}
      <div className="flex gap-4 flex-wrap">
        
        {/* Product Card */}
        <div className="bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm w-[240px]">
          <Image
            src="/watch.jpg"
            alt="Smart Watch"
            width={60}
            height={60}
            className="rounded-lg object-contain"
          />
          <div>
            <h4 className="font-semibold text-gray-800 text-sm">
              Smart Watch 4
            </h4>
            <p className="text-blue-600 font-bold text-sm">
              $129{" "}
              <span className="line-through text-gray-400 text-xs">
                $199
              </span>
            </p>
          </div>
        </div>

        {/* Product Card */}
        <div className="bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm w-[240px]">
          <Image
            src="/bag.webp"
            alt="Elite Keyboard"
            width={60}
            height={60}
            className="rounded-lg object-contain"
          />
          <div>
            <h4 className="font-semibold text-gray-800 text-sm">
              Elite Keyboard
            </h4>
            <p className="text-blue-600 font-bold text-sm">
              $89{" "}
              <span className="line-through text-gray-400 text-xs">
                $149
              </span>
            </p>
          </div>
        </div>

      </div>
    </section>
    </div>
  );
}
