"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { getProductById } from "@/data/products";
import ProductIllustration from "@/components/ProductIllustrations";

/* ─────────────────────────────────────────────────────────────
   SceneSlot — renders a product illustration or a dashed
   empty-state placeholder at an absolute scene position.
───────────────────────────────────────────────────────────── */
interface SlotProps {
  productId?: string | null;
  label: string;
  icon: string;
  style: React.CSSProperties;
  zIndex?: number;
  emptyClass?: string;
  hasShadow?: boolean;
}

function SceneSlot({
  productId,
  label,
  icon,
  style,
  zIndex = 20,
  emptyClass = "",
  hasShadow = false,
}: SlotProps) {
  const product = productId ? getProductById(productId) : null;
  return (
    <div className="absolute" style={{ ...style, zIndex }}>
      <AnimatePresence mode="wait">
        {product ? (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.72, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.72, y: -10 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="w-full h-full"
            style={
              hasShadow
                ? { filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.25))" }
                : undefined
            }
          >
            <ProductIllustration
              productId={product.id}
              className="w-full h-full"
            />
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`w-full h-full border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-1 bg-white/25 backdrop-blur-sm border-stone-400/40 ${emptyClass}`}
          >
            <span className="text-sm leading-none opacity-50">{icon}</span>
            <span className="text-[0.48rem] font-extrabold uppercase tracking-widest text-stone-500/80 text-center leading-tight px-1">
              + {label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   DeskScene — renders a distinct desk SVG per product ID so
   switching desks gives immediate visual feedback in the scene.
───────────────────────────────────────────────────────────── */
function DeskScene({ deskId }: { deskId: string | null }) {
  // ── Empty / placeholder desk (greyed out) ──────────────────
  if (!deskId) {
    return (
      <svg
        viewBox="0 0 860 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        style={{ filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.10))" }}
      >
        <rect x="0" y="0" width="860" height="82" rx="10" fill="#EDE0CA" />
        <rect x="0" y="0" width="860" height="20" rx="10" fill="#F5EDDE" />
        <rect x="0" y="72" width="860" height="14" rx="4" fill="#C8BA9A" />
        <rect x="0" y="86" width="860" height="106" fill="#BBA87A" />
        <rect x="0" y="184" width="860" height="10" rx="4" fill="#9A8A5A" />
        <rect x="20" y="192" width="34" height="78" rx="6" fill="#907050" />
        <rect x="806" y="192" width="34" height="78" rx="6" fill="#907050" />
        <rect x="13" y="262" width="48" height="12" rx="5" fill="#806848" />
        <rect x="799" y="262" width="48" height="12" rx="5" fill="#806848" />
      </svg>
    );
  }

  // ── Mechanical Standing Desk (motorised column legs, no drawers) ──
  if (deskId === "desk-standing") {
    return (
      <svg
        viewBox="0 0 860 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        style={{ filter: "drop-shadow(0 14px 36px rgba(0,0,0,0.22))" }}
      >
        {/* Surface */}
        <rect x="0" y="0" width="860" height="78" rx="10" fill="#E8C98A" />
        <rect x="0" y="0" width="860" height="18" rx="10" fill="#FFF4D6" />
        {[80, 200, 320, 450, 570, 690, 800].map((x) => (
          <line
            key={x}
            x1={x}
            y1="3"
            x2={x + 18}
            y2="74"
            stroke="#C8A85A"
            strokeWidth="1.2"
            opacity="0.45"
          />
        ))}
        <rect x="0" y="68" width="860" height="16" rx="4" fill="#C8A050" />
        {/* Column legs (motorised box style) */}
        <rect x="28" y="84" width="44" height="206" rx="8" fill="#3A3A3A" />
        <rect x="33" y="90" width="34" height="180" rx="4" fill="#4A4A4A" />
        {/* Column keypad */}
        <rect x="28" y="128" width="44" height="30" rx="4" fill="#2A2A2A" />
        <rect x="32" y="131" width="14" height="10" rx="2" fill="#555" />
        <rect
          x="50"
          y="131"
          width="14"
          height="10"
          rx="2"
          fill="#E07A3A"
          opacity="0.85"
        />
        <circle cx="38" cy="220" r="3" fill="#4ade80" opacity="0.9" />
        <circle cx="38" cy="210" r="3" fill="#4ade80" opacity="0.45" />
        {/* Right column */}
        <rect x="788" y="84" width="44" height="206" rx="8" fill="#3A3A3A" />
        <rect x="793" y="90" width="34" height="180" rx="4" fill="#4A4A4A" />
        <circle cx="822" cy="220" r="3" fill="#4ade80" opacity="0.9" />
        {/* Crossbar */}
        <rect x="68" y="268" width="724" height="12" rx="5" fill="#2D2D2D" />
        {/* Feet */}
        <rect x="18" y="282" width="64" height="14" rx="5" fill="#222" />
        <rect x="778" y="282" width="64" height="14" rx="5" fill="#222" />
        {/* Cable management slot */}
        <rect x="390" y="74" width="80" height="14" rx="3" fill="#B89040" />
        <rect
          x="400"
          y="77"
          width="60"
          height="8"
          rx="2"
          fill="#2D2D2D"
          opacity="0.4"
        />
      </svg>
    );
  }

  // ── Studio / Minimal Desk (clean solid legs, no drawers) ──
  if (deskId === "desk-minimal") {
    return (
      <svg
        viewBox="0 0 860 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        style={{ filter: "drop-shadow(0 14px 36px rgba(0,0,0,0.18))" }}
      >
        {/* Surface – lighter birch tone */}
        <rect x="0" y="0" width="860" height="80" rx="10" fill="#FAF3E0" />
        <rect
          x="0"
          y="0"
          width="860"
          height="18"
          rx="10"
          fill="#FFFFFF"
          opacity="0.8"
        />
        {[70, 180, 290, 400, 510, 620, 730].map((x) => (
          <line
            key={x}
            x1={x}
            y1="4"
            x2={x + 16}
            y2="76"
            stroke="#D8C898"
            strokeWidth="1"
            opacity="0.4"
          />
        ))}
        <rect x="0" y="70" width="860" height="18" rx="4" fill="#E0C880" />
        {/* Clean tapered legs */}
        <rect x="36" y="88" width="28" height="184" rx="6" fill="#C8B078" />
        <rect x="796" y="88" width="28" height="184" rx="6" fill="#C8B078" />
        {/* Thin crossbar */}
        <rect x="62" y="238" width="736" height="8" rx="4" fill="#B89A60" />
        {/* Rubberised feet */}
        <rect x="28" y="264" width="44" height="10" rx="4" fill="#444" />
        <rect x="788" y="264" width="44" height="10" rx="4" fill="#444" />
        {/* Cable grommet */}
        <circle cx="160" cy="79" r="6" fill="#D8C080" />
        <circle cx="160" cy="79" r="3" fill="#555" opacity="0.5" />
      </svg>
    );
  }

  // ── Premium/Corner Desk (large L-shape with storage pedestal) ──
  return (
    <svg
      viewBox="0 0 860 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      style={{ filter: "drop-shadow(0 14px 36px rgba(0,0,0,0.22))" }}
    >
      {/* Main surface – darker walnut */}
      <rect x="0" y="0" width="860" height="80" rx="10" fill="#C8935A" />
      <rect x="0" y="0" width="860" height="18" rx="10" fill="#E8B07A" />
      {[60, 160, 260, 360, 460, 560, 660, 760].map((x) => (
        <line
          key={x}
          x1={x}
          y1="3"
          x2={x + 20}
          y2="77"
          stroke="#A87040"
          strokeWidth="1.5"
          opacity="0.35"
        />
      ))}
      <rect x="0" y="70" width="860" height="16" rx="4" fill="#A07038" />
      {/* Heavy storage pedestal left */}
      <rect x="20" y="86" width="140" height="180" rx="8" fill="#A07038" />
      <rect x="24" y="90" width="132" height="82" rx="5" fill="#B8884A" />
      <rect x="28" y="96" width="124" height="32" rx="4" fill="#C89A5A" />
      <rect x="70" y="110" width="40" height="6" rx="3" fill="#8A5C28" />
      <rect x="28" y="136" width="124" height="32" rx="4" fill="#C89A5A" />
      <rect x="70" y="150" width="40" height="6" rx="3" fill="#8A5C28" />
      {/* Storage pedestal right */}
      <rect x="700" y="86" width="140" height="180" rx="8" fill="#A07038" />
      <rect x="704" y="90" width="132" height="82" rx="5" fill="#B8884A" />
      <rect x="708" y="96" width="124" height="32" rx="4" fill="#C89A5A" />
      <rect x="750" y="110" width="40" height="6" rx="3" fill="#8A5C28" />
      <rect x="708" y="136" width="124" height="32" rx="4" fill="#C89A5A" />
      <rect x="750" y="150" width="40" height="6" rx="3" fill="#8A5C28" />
      {/* Open middle section */}
      <rect x="160" y="86" width="540" height="180" rx="0" fill="#9A6830" />
      {/* Foot rail */}
      <rect x="10" y="258" width="840" height="14" rx="5" fill="#7A4E20" />
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Main RoomPreview
───────────────────────────────────────────────────────────── */
export default function RoomPreview() {
  const { selectedDeskId, selectedChairId, accessorySlots } =
    useWorkspaceStore();

  const hasDesk = !!selectedDeskId;
  const hasMonitor = !!accessorySlots.monitor;

  return (
    <div className="w-full select-none rounded-2xl overflow-hidden shadow-2xl border border-black/[0.07]">
      {/* 16 : 9 scene stage */}
      <div className="relative w-full" style={{ aspectRatio: "16 / 9" }}>
        {/* ── Background: wall + floor ───────────────────── */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg,#FEF3E2 0%,#F5E6C8 54%,#D4AA70 55%,#C89558 100%)",
          }}
        />
        {/* Subtle wall grid marks */}
        {[14, 28, 42].map((y) => (
          <div
            key={y}
            className="absolute left-0 right-0"
            style={{
              top: `${y}%`,
              height: "1px",
              background: "rgba(180,130,60,0.07)",
            }}
          />
        ))}
        {/* Floor shadow under desk */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: "12%",
            width: "76%",
            bottom: "13%",
            height: "7%",
            background:
              "radial-gradient(ellipse,rgba(0,0,0,0.20) 0%,transparent 70%)",
          }}
        />

        {/* ── monis.rent badge ────────────────────────────── */}
        <div
          className="absolute top-3 left-4 z-50 px-2.5 py-1 rounded-full text-[0.6rem] font-extrabold tracking-widest uppercase"
          style={{
            background: "rgba(255,255,255,0.55)",
            backdropFilter: "blur(8px)",
            color: "#B05A14",
          }}
        >
          monis.rent
        </div>

        {/*
          ═══════════════════════════════════════════════════════
          ITEMS SITTING ON THE DESK (rise up above desk surface)

          Desk SVG surface top-face sits at:
            top: 45% of container
          Items' bottoms should be near 50% so they appear
          to rest on the ~5% thick surface.
          ═══════════════════════════════════════════════════════
        */}

        {/* LAMP — back-right of desk */}
        <SceneSlot
          productId={hasDesk ? accessorySlots.lamp : null}
          label="Add Lamp"
          icon="💡"
          style={{ left: "67%", top: "9%", width: "15%", height: "38%" }}
          zIndex={22}
          hasShadow
        />
        {/* PLANT — far-left corner of the desk, pot bottom aligned to desk surface */}
        <SceneSlot
          productId={hasDesk ? accessorySlots.plant : null}
          label="Add Plant"
          icon="🪴"
          style={{ left: "17%", top: "14%", width: "16%", height: "32%" }}
          zIndex={22}
          hasShadow
        />
        {/* MONITOR — back-center of desk */}
        <SceneSlot
          productId={hasDesk ? accessorySlots.monitor : null}
          label="Add Monitor"
          icon="🖥️"
          style={{ left: "30%", top: "5%", width: "32%", height: "45%" }}
          zIndex={22}
          hasShadow
        />

        {/* WEBCAM — tiny, perched on top of the monitor */}
        {hasMonitor && (
          <SceneSlot
            productId={accessorySlots.webcam}
            label="Webcam"
            icon="📷"
            style={{ left: "38%", top: "3%", width: "12%", height: "9%" }}
            zIndex={24}
          />
        )}

        {/*
          ═══════════════════════════════════════════════════════
          THE DESK FURNITURE (always visible as the scene stage)
          ═══════════════════════════════════════════════════════
        */}

        {/* Desk SVG — unique shape per selected product, animates on swap */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedDeskId ?? "empty-desk"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            className="absolute"
            style={{
              left: "5%",
              top: "44%",
              width: "90%",
              height: "40%",
              zIndex: 12,
            }}
          >
            <DeskScene deskId={selectedDeskId} />
          </motion.div>
        </AnimatePresence>

        {/* "Pick a desk" prompt when empty */}
        <AnimatePresence>
          {!hasDesk && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute pointer-events-none flex items-center justify-center"
              style={{
                left: "18%",
                top: "49%",
                width: "64%",
                height: "11%",
                zIndex: 13,
              }}
            >
              <p className="text-[0.58rem] font-bold text-amber-900/35 uppercase tracking-widest text-center">
                ← Choose a desk to get started
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* KEYBOARD — flat on the desk surface */}
        <SceneSlot
          productId={hasDesk ? accessorySlots.keyboard : null}
          label="Add Keyboard"
          icon="⌨️"
          style={{ left: "35%", top: "44%", width: "44%", height: "13%" }}
          zIndex={23}
          emptyClass="rounded-lg"
        />

        {/*
          ═══════════════════════════════════════════════════════
          CHAIR — in front of (and below) the desk, highest z
          so it appears closest to the viewer.
          ═══════════════════════════════════════════════════════
        */}
        <SceneSlot
          productId={selectedChairId}
          label="Add Chair"
          icon="🪑"
          style={{ left: "43%", top: "56%", width: "30%", height: "43%" }}
          zIndex={30}
          hasShadow
        />

        {/* Global welcome hint when nothing is chosen yet */}
        <AnimatePresence>
          {!hasDesk && !selectedChairId && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ delay: 0.3 }}
              className="absolute inset-x-0 flex justify-center pointer-events-none"
              style={{ bottom: "4%", zIndex: 40 }}
            >
              <div
                className="px-5 py-2 rounded-full text-[0.65rem] font-semibold text-amber-900/55"
                style={{
                  background: "rgba(255,255,255,0.72)",
                  backdropFilter: "blur(8px)",
                }}
              >
                Your dream setup starts here — browse the catalog 👈
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
