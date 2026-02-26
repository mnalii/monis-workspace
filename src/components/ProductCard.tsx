"use client";

import { motion } from "framer-motion";
import { Product, formatIDR } from "@/data/products";
import ProductIllustration from "@/components/ProductIllustrations";

interface ProductCardProps {
  product: Product;
  selected: boolean;
  onSelect: (product: Product) => void;
}

export default function ProductCard({
  product,
  selected,
  onSelect,
}: ProductCardProps) {
  return (
    <motion.button
      onClick={() => onSelect(product)}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 24 }}
      className={`group relative w-full text-left rounded-2xl overflow-hidden transition-all duration-200
        ${
          selected
            ? "ring-2 ring-[#E07A3A] shadow-lg shadow-orange-200/60"
            : "ring-1 ring-black/8 hover:ring-black/15 shadow-sm hover:shadow-md"
        }
      `}
      aria-pressed={selected}
      aria-label={`${selected ? "Deselect" : "Select"} ${product.name}`}
    >
      {/* Illustration */}
      <div
        className="relative w-full bg-gradient-to-br from-amber-50 to-stone-100"
        style={{ aspectRatio: "4/3" }}
      >
        <div className="absolute inset-0 p-3">
          <ProductIllustration
            productId={product.id}
            className="w-full h-full transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-200" />

        {/* Selected checkmark */}
        {selected && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute top-2 right-2 w-6 h-6 bg-[#E07A3A] rounded-full flex items-center justify-center shadow-md"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M2 6l3 3 5-5"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        )}
      </div>

      {/* Content */}
      <div
        className={`px-3 py-2.5 transition-colors duration-200 ${selected ? "bg-orange-50" : "bg-white"}`}
      >
        <p className="text-[0.8rem] font-semibold text-gray-900 leading-snug line-clamp-1">
          {product.name}
        </p>
        <p className="text-[0.7rem] text-gray-500 mt-0.5 line-clamp-1 hidden sm:block">
          {product.description}
        </p>
        <p
          className={`text-[0.75rem] font-bold mt-1.5 ${selected ? "text-[#E07A3A]" : "text-gray-700"}`}
        >
          {formatIDR(product.price)}
          <span className="text-[0.65rem] font-normal text-gray-400">/mo</span>
        </p>
      </div>
    </motion.button>
  );
}
