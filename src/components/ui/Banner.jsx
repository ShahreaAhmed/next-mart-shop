"use client";

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from "framer-motion";

const banners = [
  "/banner1.png",
  "/banner2.png",
  "/banner3.jpg",
  "/banner4.jpg",
  "/banner5.jpg",
  "/banner6.jpg",
];

export default function Banner() {
  const [index, setIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setIndex((prev) => (prev + 1) % banners.length);
  const prevSlide = () => setIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));

  return (
    <div className="relative w-full max-w-7xl mx-auto h-[300px] md:h-[350px] lg:h-[400px] overflow-hidden rounded-xl">
      <AnimatePresence>
        <motion.img
          key={index}
          src={banners[index]}
          alt="Banner"
          className="absolute w-full h-full object-cover object-center"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.8 }}
        />
      </AnimatePresence>

      {/* Prev Button */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 text-white px-3 py-2 rounded-full hover:bg-black/60 transition"
      >
        ‹
      </button>

      {/* Next Button */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 text-white px-3 py-2 rounded-full hover:bg-black/60 transition"
      >
        ›
      </button>
    </div>
  );
}
