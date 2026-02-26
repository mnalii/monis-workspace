import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Product, SlotId, getProductById } from "@/data/products";

export interface WorkspaceState {
  selectedDeskId: string | null;
  selectedChairId: string | null;
  /** Maps slotId → productId for accessories */
  accessorySlots: Partial<Record<SlotId, string>>;

  // Actions
  setDesk: (productId: string) => void;
  setChair: (productId: string) => void;
  toggleAccessory: (product: Product) => void;
  clearWorkspace: () => void;

  // Derived helpers (computed inside selector)
  monthlyTotal: () => number;
  selectedItems: () => Product[];
}

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set, get): WorkspaceState => ({
      selectedDeskId: null,
      selectedChairId: null,
      accessorySlots: {},

      setDesk: (productId) =>
        set((s) => ({
          selectedDeskId: s.selectedDeskId === productId ? null : productId,
        })),

      setChair: (productId) =>
        set((s) => ({
          selectedChairId: s.selectedChairId === productId ? null : productId,
        })),

      toggleAccessory: (product) =>
        set((s) => {
          const current = s.accessorySlots[product.slot];
          if (current === product.id) {
            // Deselect
            const next = { ...s.accessorySlots };
            delete next[product.slot];
            return { accessorySlots: next };
          }
          // Select (replaces any existing in same slot)
          return {
            accessorySlots: { ...s.accessorySlots, [product.slot]: product.id },
          };
        }),

      clearWorkspace: () =>
        set({
          selectedDeskId: null,
          selectedChairId: null,
          accessorySlots: {},
        }),

      monthlyTotal: () => {
        const { selectedDeskId, selectedChairId, accessorySlots } = get();
        let total = 0;
        if (selectedDeskId) {
          const d = getProductById(selectedDeskId);
          if (d) total += d.price;
        }
        if (selectedChairId) {
          const c = getProductById(selectedChairId);
          if (c) total += c.price;
        }
        for (const slotId of Object.keys(accessorySlots) as SlotId[]) {
          const pid = accessorySlots[slotId];
          if (pid) {
            const p = getProductById(pid);
            if (p) total += p.price;
          }
        }
        return total;
      },

      selectedItems: () => {
        const { selectedDeskId, selectedChairId, accessorySlots } = get();
        const items: Product[] = [];
        if (selectedDeskId) {
          const p = getProductById(selectedDeskId);
          if (p) items.push(p);
        }
        if (selectedChairId) {
          const p = getProductById(selectedChairId);
          if (p) items.push(p);
        }
        for (const slotId of Object.keys(accessorySlots) as SlotId[]) {
          const pid = accessorySlots[slotId];
          if (pid) {
            const p = getProductById(pid);
            if (p) items.push(p);
          }
        }
        return items;
      },
    }),
    {
      name: "monis-workspace-v1",
      storage: createJSONStorage(() => {
        // sessionStorage is unavailable during SSR; fall back gracefully
        if (typeof window !== "undefined") return sessionStorage;
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        };
      }),
      partialize: (state) => ({
        selectedDeskId: state.selectedDeskId,
        selectedChairId: state.selectedChairId,
        accessorySlots: state.accessorySlots,
      }),
    },
  ),
);
