export type Category = "desk" | "chair" | "accessory";
export type SlotId =
  | "desk"
  | "chair"
  | "monitor"
  | "lamp"
  | "webcam"
  | "keyboard"
  | "plant";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // IDR per month
  category: Category;
  slot: SlotId;
  image: string;
  accentColor: string;
}

export const products: Product[] = [
  // ── Desks ────────────────────────────────────────────────────────────────
  {
    id: "desk-standing",
    name: "Mechanical Standing Desk",
    description:
      "Height-adjustable motorised desk. Sit or stand — your back will thank you.",
    price: 450_000,
    category: "desk",
    slot: "desk",
    image: "", // SVG via ProductIllustrations component (keyed by id)
    accentColor: "#8B7355",
  },
  {
    id: "desk-minimal",
    name: "Studio Office Desk",
    description:
      "Solid, spacious surface with neat cable management. The classic choice.",
    price: 290_000,
    category: "desk",
    slot: "desk",
    image: "",
    accentColor: "#C8B89A",
  },
  {
    id: "desk-corner",
    name: "Premium Bali Setup Desk",
    description:
      "The full monis.rent premium setup — as seen in our best Bali spaces.",
    price: 380_000,
    category: "desk",
    slot: "desk",
    image: "",
    accentColor: "#6B8CAE",
  },

  // ── Chairs ───────────────────────────────────────────────────────────────
  {
    id: "chair-mesh",
    name: "Fantech Gaming Chair",
    description:
      "Ergonomic lumbar support, breathable fabric, built for marathon sessions.",
    price: 350_000,
    category: "chair",
    slot: "chair",
    image: "",
    accentColor: "#2D2D2D",
  },
  {
    id: "chair-executive",
    name: "Executive Office Chair",
    description:
      "Premium high-back chair with plush seat. Make clients jealous.",
    price: 420_000,
    category: "chair",
    slot: "chair",
    image: "",
    accentColor: "#4A3728",
  },
  {
    id: "chair-task",
    name: "Bali Nomad Task Chair",
    description:
      "Lightweight, adjustable armrests. The everyday Bali workhorse.",
    price: 280_000,
    category: "chair",
    slot: "chair",
    image: "",
    accentColor: "#5C7A6E",
  },

  // ── Accessories ──────────────────────────────────────────────────────────
  {
    id: "monitor-single",
    name: 'AOC 27" 4K Monitor',
    description:
      "IPS panel, 99% sRGB, flicker-free. Your eyes will thank you at hour six.",
    price: 250_000,
    category: "accessory",
    slot: "monitor",
    image: "",
    accentColor: "#1A1A2E",
  },
  {
    id: "monitor-dual",
    name: '27" 4K Multitasking Monitor',
    description:
      "USB-C one-cable setup, built-in KVM switch. Terminal on one, browser on the other.",
    price: 420_000,
    category: "accessory",
    slot: "monitor",
    image: "",
    accentColor: "#0F3460",
  },
  {
    id: "lamp-desk",
    name: "Gooseneck Desk Lamp",
    description:
      "Adjustable LED gooseneck lamp. Eye-care mode, warm/cool tones, dimmer control.",
    price: 75_000,
    category: "accessory",
    slot: "lamp",
    image: "",
    accentColor: "#E07A3A",
  },
  {
    id: "webcam-4k",
    name: "Logitech Brio 4K Webcam",
    description:
      "4K HDR, auto-focus, built-in noise cancellation. Zoom calls that impress.",
    price: 120_000,
    category: "accessory",
    slot: "webcam",
    image: "",
    accentColor: "#2D6A4F",
  },
  {
    id: "keyboard-set",
    name: "Logitech MX Keys Keyboard",
    description:
      "Backlit, multi-device pairing, perfect keystroke feel. The pro's choice.",
    price: 150_000,
    category: "accessory",
    slot: "keyboard",
    image: "",
    accentColor: "#3D405B",
  },
  {
    id: "plant-desk",
    name: "Potted Desk Plant",
    description:
      "A lush potted plant to bring calm, colour, and fresh vibes to your workspace.",
    price: 50_000,
    category: "accessory",
    slot: "plant",
    image: "",
    accentColor: "#2D6A4F",
  },
];

export const desks = products.filter((p) => p.category === "desk");
export const chairs = products.filter((p) => p.category === "chair");
export const accessories = products.filter((p) => p.category === "accessory");

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id);

export const formatIDR = (amount: number): string =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
