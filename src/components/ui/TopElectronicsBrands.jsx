"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const brands = [
  {
    id: 1,
    title: "IPHONE",
    offer: "UP to 80% OFF",
    bg: "bg-[#2b2b2b]",
    logo: "/apple-logo.png",
    product: "/iphone3.png",
    text: "text-white",
  },
  {
    id: 2,
    title: "REALME",
    offer: "UP to 80% OFF",
    bg: "bg-[#fff2cc]",
    logo: "/realme-logo.png",
    product: "/realme-phone.webp",
    text: "text-black",
  },
  {
    id: 3,
    title: "XIAOMI",
    offer: "UP to 80% OFF",
    bg: "bg-[#ffe7d6]",
    logo: "/mi-logo.png",
    product: "/xiaomi-phone.png",
    text: "text-black",
  },
  {
    id: 4,
    title: "SAMSUNG",
    offer: "UP to 70% OFF",
    bg: "bg-[#e8f0ff]",
    logo: "/samsung-logo.jpg",
    product: "/samsung-phone.png",
    text: "text-black",
  },
];

// infinite illusion
const infiniteBrands = [...brands, ...brands];

export default function TopElectronicsBrands() {
  const carouselRef = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (carouselRef.current) {
      const scrollWidth = carouselRef.current.scrollWidth;
      const offsetWidth = carouselRef.current.offsetWidth;
      setWidth(scrollWidth - offsetWidth);
    }
  }, []);

  return (
    <section  className="bg-white">
    <div className="max-w-7xl mx-auto px-5 py-10 bg-white">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-gray-100 pb-2 mb-7">
        <div className="relative">
          <h2 className="text-lg font-semibold text-gray-700">
            Top <span className="text-[#0095DA]">Electronics Brands</span>
          </h2>
          <div className="absolute -bottom-2 left-0 w-full h-[3px] bg-[#0095DA] rounded"></div>
        </div>

        <Link
          href="/products"
          className="text-sm text-gray-500 hover:text-[#0095DA]"
        >
          View All →
        </Link>
      </div>

      {/* Drag Carousel */}
      <motion.div
        ref={carouselRef}
        className="overflow-hidden cursor-grab"
        whileTap={{ cursor: "grabbing" }}
      >
        <motion.div
          drag="x"
          dragConstraints={{ right: 0, left: -width }}
          className="flex gap-4 md:gap-6"
        >
          {infiniteBrands.map((brand, index) => (
            <div
              key={`${brand.id}-${index}`}
              className={`
                relative rounded-2xl p-4 md:p-6
                h-44 md:h-48
                min-w-[100%]
                sm:min-w-[50%]
                lg:min-w-[33.333%]
                ${brand.bg} ${brand.text}
              `}
            >
              <span className="inline-block px-3 py-1 text-xs rounded-full bg-black/20 mb-3">
                {brand.title}
              </span>

              <Image
                src={brand.logo}
                alt={brand.title}
                width={70}
                height={36}
                className="mb-2"
              />

              <p className="text-sm font-medium">{brand.offer}</p>

              {/* Product image */}
              <div className="absolute right-3 bottom-5 w-20 h-32 md:w-40 md:h-36">
                <Image
                  src={brand.product}
                  alt={brand.title}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
    </section>
  );
}
