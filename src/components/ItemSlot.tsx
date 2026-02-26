"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Product } from "@/data/products";
import ProductIllustration from "@/components/ProductIllustrations";

interface ItemSlotProps {
  product: Product | null | undefined;
  label: string;
  icon: string;
}

export default function ItemSlot({ product, label, icon }: ItemSlotProps) {
  return (
    <div className="w-full h-full flex flex-col gap-1">
      <AnimatePresence mode="wait">
        {product ? (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.82, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.82, y: -6 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            className="flex-1 flex flex-col min-h-0"
          >
            {/* Illustration card */}
            <div className="flex-1 relative rounded-xl overflow-hidden bg-gradient-to-br from-amber-50 to-stone-100 shadow-[0_4px_16px_rgba(0,0,0,0.10)] border border-black/[0.06] min-h-0 flex flex-col">
              <div className="flex-1 p-2 min-h-0">
                <ProductIllustration
                  productId={product.id}
                  className="w-full h-full"
                />
              </div>
              {/* Bottom name strip */}
              <div className="flex-shrink-0 bg-black/[0.45] backdrop-blur-sm px-2 py-1.5">
                <p className="text-white text-[0.55rem] font-bold leading-tight line-clamp-2 text-center">
                  {product.name}
                </p>
              </div>
            </div>
            {/* Slot label */}
            <p className="text-[0.52rem] text-center text-gray-400 font-semibold uppercase tracking-widest flex-shrink-0">
              {icon} {label}
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col min-h-0"
          >
            <div className="flex-1 rounded-xl border-2 border-dashed border-black/[0.10] bg-transparent flex flex-col items-center justify-center gap-1 min-h-0">
              <span className="text-base opacity-30">{icon}</span>
              <span className="text-[0.5rem] font-semibold uppercase tracking-widest text-black/25 text-center px-1">
                {label}
              </span>
            </div>
            <p className="text-[0.52rem] text-center text-gray-300 font-semibold uppercase tracking-widest flex-shrink-0">
              {icon} {label}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
