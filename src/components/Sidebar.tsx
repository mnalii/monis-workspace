"use client";

import { useState } from "react";
import { desks, chairs, accessories, Product } from "@/data/products";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import CategoryTabs, { Tab } from "./CategoryTabs";
import ProductCard from "./ProductCard";

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState<Tab>("desk");
  const {
    selectedDeskId,
    selectedChairId,
    accessorySlots,
    setDesk,
    setChair,
    toggleAccessory,
  } = useWorkspaceStore();

  const handleSelect = (product: Product) => {
    if (product.category === "desk") setDesk(product.id);
    else if (product.category === "chair") setChair(product.id);
    else toggleAccessory(product);
  };

  const isSelected = (product: Product) => {
    if (product.category === "desk") return selectedDeskId === product.id;
    if (product.category === "chair") return selectedChairId === product.id;
    return accessorySlots[product.slot] === product.id;
  };

  const displayProducts =
    activeTab === "desk" ? desks : activeTab === "chair" ? chairs : accessories;

  return (
    <aside className="flex flex-col h-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-black/[0.06] overflow-hidden">
      {/* Header */}
      <div className="px-4 pt-5 pb-3 border-b border-black/[0.06]">
        <h2 className="text-sm font-bold text-gray-900 mb-3">
          Build Your Setup
        </h2>
        <CategoryTabs active={activeTab} onChange={setActiveTab} />
      </div>

      {/* Product grid */}
      <div className="flex-1 overflow-y-auto p-3">
        <div className="grid grid-cols-2 gap-2.5">
          {displayProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              selected={isSelected(product)}
              onSelect={handleSelect}
            />
          ))}
        </div>

        {activeTab === "accessory" && (
          <p className="text-[0.65rem] text-gray-400 text-center mt-4 px-2">
            Tap to add · Tap again to remove · Only one per slot
          </p>
        )}
      </div>
    </aside>
  );
}
