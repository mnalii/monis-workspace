"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { formatIDR } from "@/data/products";
import ProductIllustration from "@/components/ProductIllustrations";

export default function PriceSummary() {
  const router = useRouter();
  const { selectedItems, monthlyTotal, clearWorkspace } = useWorkspaceStore();

  const items = selectedItems();
  const total = monthlyTotal();
  const hasItems = items.length > 0;

  return (
    <aside className="flex flex-col h-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-black/[0.06] overflow-hidden">
      {/* Header */}
      <div className="px-4 pt-5 pb-3 border-b border-black/[0.06] flex items-center justify-between">
        <h2 className="text-sm font-bold text-gray-900">Your Setup</h2>
        {hasItems && (
          <button
            onClick={clearWorkspace}
            className="text-[0.65rem] text-gray-400 hover:text-red-400 transition-colors font-medium"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Items list */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2">
        <AnimatePresence initial={false}>
          {items.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 20, height: 0 }}
              animate={{ opacity: 1, x: 0, height: "auto" }}
              exit={{ opacity: 0, x: -20, height: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
              className="overflow-hidden"
            >
              <div className="flex items-center gap-2.5 bg-stone-50 rounded-xl p-2 border border-black/[0.04]">
                <div className="w-9 h-9 rounded-lg overflow-hidden bg-gradient-to-br from-amber-50 to-stone-100 flex-shrink-0 p-0.5">
                  <ProductIllustration
                    productId={item.id}
                    className="w-full h-full"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[0.72rem] font-semibold text-gray-800 truncate">
                    {item.name}
                  </p>
                  <p className="text-[0.65rem] text-[#E07A3A] font-bold">
                    {formatIDR(item.price)}/mo
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {!hasItems && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="text-4xl mb-3">🏝️</div>
            <p className="text-xs font-semibold text-gray-500">
              Nothing selected yet
            </p>
            <p className="text-[0.65rem] text-gray-400 mt-1">
              Pick from the left to build your perfect Bali workspace
            </p>
          </div>
        )}
      </div>

      {/* Total + CTA */}
      <div className="px-4 pb-5 pt-3 border-t border-black/[0.06]">
        <div className="flex items-baseline justify-between mb-4">
          <span className="text-xs text-gray-500 font-medium">
            Monthly total
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={total}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="text-xl font-extrabold text-gray-900 tabular-nums"
            >
              {total > 0 ? formatIDR(total) : "—"}
            </motion.span>
          </AnimatePresence>
        </div>

        <motion.button
          onClick={() => router.push("/checkout")}
          disabled={!hasItems}
          whileHover={hasItems ? { scale: 1.02 } : {}}
          whileTap={hasItems ? { scale: 0.98 } : {}}
          className={`w-full py-3 rounded-xl text-sm font-bold transition-all duration-200
            ${
              hasItems
                ? "bg-[#E07A3A] text-white shadow-lg shadow-orange-300/40 hover:bg-[#D06A2A]"
                : "bg-stone-100 text-stone-400 cursor-not-allowed"
            }
          `}
        >
          {hasItems ? "Rent This Setup →" : "Select items to continue"}
        </motion.button>

        <p className="text-[0.6rem] text-gray-400 text-center mt-2.5">
          No commitment · Cancel or change anytime · Delivered to Bali
        </p>
      </div>
    </aside>
  );
}
