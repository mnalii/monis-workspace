/**
 * Hand-crafted SVG illustrations for every product.
 * Each component is self-contained, sized to a 200×200 viewBox.
 */

import React from "react";

// ─── Desks ────────────────────────────────────────────────────────────────────

export const DeskStanding = () => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {/* Shadow */}
    <ellipse cx="100" cy="185" rx="72" ry="8" fill="#00000015" />
    {/* Left leg column (motorised) */}
    <rect x="30" y="90" width="14" height="90" rx="4" fill="#3A3A3A" />
    <rect x="33" y="100" width="8" height="70" rx="2" fill="#555" />
    {/* Right leg column */}
    <rect x="156" y="90" width="14" height="90" rx="4" fill="#3A3A3A" />
    <rect x="159" y="100" width="8" height="70" rx="2" fill="#555" />
    {/* Crossbar */}
    <rect x="40" y="168" width="120" height="8" rx="4" fill="#2D2D2D" />
    {/* Desktop surface */}
    <rect x="18" y="76" width="164" height="20" rx="6" fill="#E8C99A" />
    <rect x="18" y="76" width="164" height="6" rx="6" fill="#F5DEB4" />
    {/* Surface edge shadow */}
    <rect
      x="18"
      y="90"
      width="164"
      height="4"
      rx="2"
      fill="#C4935A"
      opacity="0.5"
    />
    {/* Cable management strip */}
    <rect
      x="26"
      y="82"
      width="6"
      height="8"
      rx="2"
      fill="#2D2D2D"
      opacity="0.5"
    />
    {/* USB indicator lights on column */}
    <circle cx="37" cy="145" r="2" fill="#4ade80" opacity="0.9" />
    <circle cx="37" cy="135" r="2" fill="#4ade80" opacity="0.5" />
    {/* Keypad on left column */}
    <rect x="28" y="112" width="18" height="12" rx="2" fill="#444" />
    <rect x="30" y="114" width="6" height="4" rx="1" fill="#666" />
    <rect
      x="38"
      y="114"
      width="6"
      height="4"
      rx="1"
      fill="#E07A3A"
      opacity="0.8"
    />
  </svg>
);

export const DeskMinimal = () => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {/* Shadow */}
    <ellipse cx="100" cy="185" rx="72" ry="8" fill="#00000015" />
    {/* Left leg */}
    <rect x="36" y="100" width="10" height="80" rx="3" fill="#D4B896" />
    {/* Right leg */}
    <rect x="154" y="100" width="10" height="80" rx="3" fill="#D4B896" />
    {/* Crossbar */}
    <rect x="44" y="164" width="112" height="6" rx="3" fill="#C4A882" />
    {/* Desktop surface – top face */}
    <rect x="16" y="80" width="168" height="22" rx="5" fill="#FAF3E8" />
    {/* Top highlight */}
    <rect
      x="16"
      y="80"
      width="168"
      height="5"
      rx="5"
      fill="#FFFFFF"
      opacity="0.7"
    />
    {/* Front edge */}
    <rect x="16" y="96" width="168" height="6" rx="3" fill="#E8D5B4" />
    {/* Subtle grain lines */}
    <line
      x1="50"
      y1="82"
      x2="50"
      y2="100"
      stroke="#E0C89A"
      strokeWidth="1"
      opacity="0.6"
    />
    <line
      x1="90"
      y1="82"
      x2="90"
      y2="100"
      stroke="#E0C89A"
      strokeWidth="1"
      opacity="0.6"
    />
    <line
      x1="130"
      y1="82"
      x2="130"
      y2="100"
      stroke="#E0C89A"
      strokeWidth="1"
      opacity="0.6"
    />
    {/* Small cable port */}
    <circle cx="170" cy="90" r="3" fill="#C4A882" />
  </svg>
);

export const DeskCorner = () => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {/* Shadow */}
    <ellipse cx="100" cy="188" rx="78" ry="8" fill="#00000018" />
    {/* Back-left segment */}
    <rect x="14" y="80" width="86" height="18" rx="4" fill="#E8C99A" />
    <rect x="14" y="80" width="86" height="5" rx="4" fill="#F5DEB4" />
    {/* Right segment */}
    <rect x="96" y="97" width="90" height="18" rx="4" fill="#EAC896" />
    <rect x="96" y="97" width="90" height="5" rx="4" fill="#F5DEB4" />
    {/* Corner joint */}
    <rect x="84" y="80" width="20" height="35" rx="3" fill="#D4A870" />
    {/* Legs */}
    <rect x="20" y="96" width="10" height="84" rx="3" fill="#3A3A3A" />
    <rect x="170" y="113" width="10" height="68" rx="3" fill="#3A3A3A" />
    <rect x="84" y="113" width="10" height="68" rx="3" fill="#3A3A3A" />
    {/* Crossbar */}
    <rect x="28" y="172" width="68" height="6" rx="3" fill="#2D2D2D" />
    <rect x="92" y="172" width="90" height="6" rx="3" fill="#2D2D2D" />
    {/* Monitor arm hole */}
    <circle cx="50" cy="89" r="4" fill="#C4935A" />
  </svg>
);

// ─── Chairs ───────────────────────────────────────────────────────────────────

export const ChairMesh = () => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {/* Shadow */}
    <ellipse cx="100" cy="192" rx="40" ry="6" fill="#00000018" />
    {/* Base star */}
    {[0, 72, 144, 216, 288].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const x2 = 100 + 34 * Math.cos(rad);
      const y2 = 174 + 20 * Math.sin(rad);
      return (
        <line
          key={i}
          x1="100"
          y1="174"
          x2={x2}
          y2={y2}
          stroke="#2D2D2D"
          strokeWidth="5"
          strokeLinecap="round"
        />
      );
    })}
    {/* Casters */}
    {[0, 72, 144, 216, 288].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const x = 100 + 34 * Math.cos(rad);
      const y = 174 + 20 * Math.sin(rad);
      return <circle key={i} cx={x} cy={y} r="4" fill="#444" />;
    })}
    {/* Gas cylinder */}
    <rect x="95" y="138" width="10" height="36" rx="4" fill="#555" />
    <rect x="93" y="148" width="14" height="16" rx="3" fill="#3A3A3A" />
    {/* Seat */}
    <rect x="62" y="122" width="76" height="22" rx="10" fill="#1E1E1E" />
    <rect x="65" y="124" width="70" height="8" rx="6" fill="#2D2D2D" />
    {/* Lumbar support */}
    <rect
      x="78"
      y="98"
      width="44"
      height="10"
      rx="5"
      fill="#E07A3A"
      opacity="0.9"
    />
    {/* Back panel – mesh look */}
    <rect x="72" y="36" width="56" height="86" rx="10" fill="#1E1E1E" />
    {/* Mesh grid */}
    {[46, 56, 66, 76, 86, 96, 106].map((y) => (
      <line
        key={y}
        x1="76"
        y1={y}
        x2="124"
        y2={y}
        stroke="#333"
        strokeWidth="1.5"
      />
    ))}
    {[80, 88, 96, 104, 112, 120].map((x) => (
      <line
        key={x}
        x1={x}
        y1="40"
        x2={x}
        y2="116"
        stroke="#333"
        strokeWidth="1.5"
      />
    ))}
    <rect
      x="72"
      y="36"
      width="56"
      height="86"
      rx="10"
      fill="none"
      stroke="#333"
      strokeWidth="2"
    />
    {/* Headrest */}
    <rect x="80" y="20" width="40" height="22" rx="10" fill="#2D2D2D" />
    {/* Armrests */}
    <rect x="55" y="116" width="14" height="28" rx="5" fill="#2D2D2D" />
    <rect x="52" y="116" width="20" height="6" rx="3" fill="#1E1E1E" />
    <rect x="131" y="116" width="14" height="28" rx="5" fill="#2D2D2D" />
    <rect x="128" y="116" width="20" height="6" rx="3" fill="#1E1E1E" />
  </svg>
);

export const ChairExecutive = () => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {/* Shadow */}
    <ellipse cx="100" cy="192" rx="40" ry="6" fill="#00000018" />
    {/* Base */}
    {[0, 72, 144, 216, 288].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const x2 = 100 + 34 * Math.cos(rad);
      const y2 = 174 + 20 * Math.sin(rad);
      return (
        <line
          key={i}
          x1="100"
          y1="174"
          x2={x2}
          y2={y2}
          stroke="#5C3D1E"
          strokeWidth="5"
          strokeLinecap="round"
        />
      );
    })}
    {[0, 72, 144, 216, 288].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const x = 100 + 34 * Math.cos(rad);
      const y = 174 + 20 * Math.sin(rad);
      return <circle key={i} cx={x} cy={y} r="4" fill="#3D2510" />;
    })}
    {/* Cylinder */}
    <rect x="95" y="138" width="10" height="36" rx="4" fill="#8B6340" />
    <rect x="93" y="150" width="14" height="14" rx="3" fill="#6B4820" />
    {/* Seat */}
    <rect x="60" y="120" width="80" height="24" rx="12" fill="#2C1810" />
    <rect x="64" y="123" width="72" height="12" rx="8" fill="#3D2215" />
    {/* Seat cushion highlight */}
    <rect
      x="68"
      y="124"
      width="64"
      height="4"
      rx="4"
      fill="#4A2818"
      opacity="0.7"
    />
    {/* Back – tall executive */}
    <rect x="68" y="28" width="64" height="96" rx="12" fill="#2C1810" />
    {/* Quilted pattern */}
    {[40, 58, 76, 94, 108].map((y) => (
      <line
        key={y}
        x1="72"
        y1={y}
        x2="128"
        y2={y}
        stroke="#3A2010"
        strokeWidth="1.5"
      />
    ))}
    {[80, 96, 112].map((x) => (
      <line
        key={x}
        x1={x}
        y1="32"
        x2={x}
        y2="120"
        stroke="#3A2010"
        strokeWidth="1.5"
      />
    ))}
    {/* Leather highlight */}
    <path
      d="M72 38 Q100 32 128 38"
      stroke="#4A2F18"
      strokeWidth="2"
      fill="none"
    />
    {/* Headrest */}
    <rect x="76" y="14" width="48" height="20" rx="10" fill="#2C1810" />
    <rect x="80" y="16" width="40" height="10" rx="6" fill="#3A2010" />
    {/* Armrests */}
    <rect x="52" y="114" width="18" height="32" rx="6" fill="#3D2215" />
    <rect x="48" y="112" width="26" height="8" rx="4" fill="#2C1810" />
    <rect x="130" y="114" width="18" height="32" rx="6" fill="#3D2215" />
    <rect x="126" y="112" width="26" height="8" rx="4" fill="#2C1810" />
  </svg>
);

export const ChairTask = () => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {/* Shadow */}
    <ellipse cx="100" cy="192" rx="40" ry="6" fill="#00000015" />
    {/* Base */}
    {[0, 72, 144, 216, 288].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const x2 = 100 + 34 * Math.cos(rad);
      const y2 = 175 + 18 * Math.sin(rad);
      return (
        <line
          key={i}
          x1="100"
          y1="175"
          x2={x2}
          y2={y2}
          stroke="#888"
          strokeWidth="4"
          strokeLinecap="round"
        />
      );
    })}
    {[0, 72, 144, 216, 288].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const x = 100 + 34 * Math.cos(rad);
      const y = 175 + 18 * Math.sin(rad);
      return <circle key={i} cx={x} cy={y} r="3.5" fill="#555" />;
    })}
    {/* Cylinder */}
    <rect x="96" y="138" width="8" height="38" rx="3" fill="#AAA" />
    {/* Seat */}
    <rect x="62" y="124" width="76" height="18" rx="10" fill="#6B8CAE" />
    <rect x="66" y="126" width="68" height="8" rx="6" fill="#7A9DBF" />
    {/* Back */}
    <rect x="74" y="52" width="52" height="76" rx="10" fill="#6B8CAE" />
    <rect x="78" y="55" width="44" height="30" rx="8" fill="#7A9DBF" />
    {/* Lumbar curve */}
    <path
      d="M76 98 Q100 106 124 98"
      stroke="#5A7A9A"
      strokeWidth="3"
      fill="none"
    />
    {/* Support poles */}
    <rect x="82" y="124" width="6" height="30" rx="3" fill="#8899AA" />
    <rect x="112" y="124" width="6" height="30" rx="3" fill="#8899AA" />
  </svg>
);

// ─── Monitors ─────────────────────────────────────────────────────────────────

export const MonitorSingle = () => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {/* Shadow */}
    <ellipse cx="100" cy="192" rx="40" ry="6" fill="#00000015" />
    {/* Stand base */}
    <rect x="72" y="182" width="56" height="8" rx="4" fill="#2D2D2D" />
    <rect x="94" y="158" width="12" height="28" rx="3" fill="#3A3A3A" />
    <rect x="88" y="154" width="24" height="8" rx="4" fill="#2D2D2D" />
    {/* Monitor body */}
    <rect x="18" y="34" width="164" height="124" rx="10" fill="#1A1A1A" />
    {/* Screen */}
    <rect x="24" y="40" width="152" height="108" rx="6" fill="#0D1117" />
    {/* Screen content – code editor feel */}
    <rect x="28" y="44" width="8" height="100" rx="2" fill="#161B22" />
    <rect
      x="40"
      y="50"
      width="80"
      height="6"
      rx="2"
      fill="#79C0FF"
      opacity="0.7"
    />
    <rect
      x="40"
      y="62"
      width="60"
      height="6"
      rx="2"
      fill="#A5D6FF"
      opacity="0.5"
    />
    <rect
      x="40"
      y="74"
      width="100"
      height="6"
      rx="2"
      fill="#7EE787"
      opacity="0.6"
    />
    <rect
      x="40"
      y="86"
      width="50"
      height="6"
      rx="2"
      fill="#FFA657"
      opacity="0.7"
    />
    <rect
      x="40"
      y="98"
      width="88"
      height="6"
      rx="2"
      fill="#A5D6FF"
      opacity="0.5"
    />
    <rect
      x="40"
      y="110"
      width="72"
      height="6"
      rx="2"
      fill="#79C0FF"
      opacity="0.6"
    />
    <rect
      x="40"
      y="122"
      width="48"
      height="6"
      rx="2"
      fill="#7EE787"
      opacity="0.5"
    />
    {/* Status bar */}
    <rect x="24" y="140" width="152" height="8" rx="0" fill="#161B22" />
    <rect
      x="28"
      y="142"
      width="24"
      height="4"
      rx="1"
      fill="#3FB950"
      opacity="0.8"
    />
    {/* Bottom bezel */}
    <rect x="18" y="152" width="164" height="12" rx="0" fill="#1A1A1A" />
    <circle cx="100" cy="158" r="3" fill="#333" />
    {/* Brand dot */}
    <circle cx="100" cy="162" r="1.5" fill="#E07A3A" opacity="0.8" />
  </svg>
);

export const MonitorDual = () => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {/* Shadow */}
    <ellipse cx="100" cy="192" rx="64" ry="7" fill="#00000018" />
    {/* Shared stand */}
    <rect x="82" y="182" width="36" height="7" rx="3" fill="#2D2D2D" />
    <rect x="96" y="160" width="8" height="24" rx="2" fill="#3A3A3A" />
    <rect x="78" y="156" width="44" height="6" rx="3" fill="#2D2D2D" />
    {/* Left monitor */}
    <rect x="8" y="44" width="88" height="116" rx="7" fill="#1A1A1A" />
    <rect x="13" y="49" width="78" height="97" rx="4" fill="#0D1117" />
    {/* Left screen content */}
    <rect
      x="17"
      y="57"
      width="50"
      height="5"
      rx="2"
      fill="#79C0FF"
      opacity="0.6"
    />
    <rect
      x="17"
      y="67"
      width="38"
      height="5"
      rx="2"
      fill="#7EE787"
      opacity="0.5"
    />
    <rect
      x="17"
      y="77"
      width="62"
      height="5"
      rx="2"
      fill="#A5D6FF"
      opacity="0.5"
    />
    <rect
      x="17"
      y="87"
      width="30"
      height="5"
      rx="2"
      fill="#FFA657"
      opacity="0.6"
    />
    <rect
      x="17"
      y="97"
      width="54"
      height="5"
      rx="2"
      fill="#79C0FF"
      opacity="0.5"
    />
    <rect
      x="17"
      y="107"
      width="40"
      height="5"
      rx="2"
      fill="#7EE787"
      opacity="0.6"
    />
    <rect
      x="17"
      y="117"
      width="58"
      height="5"
      rx="2"
      fill="#A5D6FF"
      opacity="0.4"
    />
    {/* Right monitor */}
    <rect x="104" y="44" width="88" height="116" rx="7" fill="#1A1A1A" />
    <rect x="109" y="49" width="78" height="97" rx="4" fill="#111827" />
    {/* Right screen – browser */}
    <rect x="109" y="49" width="78" height="10" rx="4" fill="#1F2937" />
    <rect x="114" y="52" width="40" height="4" rx="2" fill="#374151" />
    <circle cx="117" cy="54" r="2.5" fill="#EF4444" opacity="0.7" />
    <circle cx="124" cy="54" r="2.5" fill="#F59E0B" opacity="0.7" />
    <circle cx="131" cy="54" r="2.5" fill="#10B981" opacity="0.7" />
    <rect
      x="114"
      y="64"
      width="69"
      height="28"
      rx="3"
      fill="#1A3A5C"
      opacity="0.8"
    />
    <rect
      x="118"
      y="68"
      width="44"
      height="5"
      rx="2"
      fill="#60A5FA"
      opacity="0.7"
    />
    <rect
      x="118"
      y="78"
      width="60"
      height="5"
      rx="2"
      fill="#93C5FD"
      opacity="0.5"
    />
    <rect x="114" y="100" width="69" height="5" rx="2" fill="#374151" />
    <rect
      x="114"
      y="111"
      width="50"
      height="5"
      rx="2"
      fill="#374151"
      opacity="0.7"
    />
    <rect
      x="114"
      y="122"
      width="62"
      height="5"
      rx="2"
      fill="#374151"
      opacity="0.5"
    />
  </svg>
);

// ─── Accessories ──────────────────────────────────────────────────────────────

export const LightBar = () => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <defs>
      <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF9C4" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#FFF9C4" stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* Shadow on floor */}
    <ellipse cx="76" cy="190" rx="38" ry="6" fill="#00000015" />
    {/* Base */}
    <rect x="44" y="175" width="64" height="12" rx="6" fill="#2D2D2D" />
    <rect x="50" y="172" width="52" height="8" rx="4" fill="#3A3A3A" />
    {/* Vertical pole stem */}
    <rect x="72" y="110" width="8" height="66" rx="4" fill="#3A3A3A" />
    {/* Gooseneck curve — drawn as a thick arc path */}
    <path
      d="M76 110 C76 75, 110 75, 128 54"
      stroke="#3A3A3A"
      strokeWidth="8"
      strokeLinecap="round"
      fill="none"
    />
    {/* Neck highlight */}
    <path
      d="M76 110 C76 75, 110 75, 128 54"
      stroke="#555"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
      opacity="0.6"
    />
    {/* Lamp head / shade (tilted ellipse + cone) */}
    <ellipse
      cx="134"
      cy="46"
      rx="28"
      ry="10"
      fill="#E07A3A"
      transform="rotate(-20 134 46)"
    />
    <path d="M110 52 L124 28 L162 36 L148 60 Z" fill="#E07A3A" />
    <path d="M114 51 L126 30 L158 38 L146 59 Z" fill="#F0924A" />
    {/* Inner shade (opening facing down-left) */}
    <ellipse
      cx="135"
      cy="55"
      rx="22"
      ry="8"
      fill="#FFF3D4"
      transform="rotate(-20 135 55)"
    />
    {/* Bulb glow */}
    <circle cx="134" cy="52" r="28" fill="url(#lampGlow)" opacity="0.55" />
    <circle cx="134" cy="52" r="14" fill="#FFFBEA" opacity="0.35" />
    {/* Light beam cone hitting the desk */}
    <path d="M116 58 L70 140 L96 140 L148 64 Z" fill="#FFF9C4" opacity="0.12" />
    {/* Hinge joint at neck-shade connection */}
    <circle cx="128" cy="54" r="6" fill="#2D2D2D" />
    <circle cx="128" cy="54" r="3" fill="#555" />
    {/* Power cord */}
    <path
      d="M76 176 Q90 182 104 176"
      stroke="#222"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

export const Webcam = () => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {/* Monitor top bar */}
    <rect x="34" y="140" width="132" height="16" rx="4" fill="#1A1A1A" />
    <rect x="40" y="136" width="120" height="8" rx="3" fill="#252525" />
    {/* Monitor clip */}
    <rect x="88" y="124" width="24" height="16" rx="4" fill="#2D2D2D" />
    <rect x="91" y="134" width="18" height="8" rx="2" fill="#1A1A1A" />
    {/* Webcam neck */}
    <rect x="96" y="106" width="8" height="20" rx="3" fill="#3A3A3A" />
    {/* Camera body */}
    <rect x="58" y="72" width="84" height="40" rx="18" fill="#1E1E1E" />
    <rect x="62" y="76" width="76" height="32" rx="14" fill="#252525" />
    {/* Lens outer */}
    <circle cx="100" cy="92" r="18" fill="#111" />
    <circle cx="100" cy="92" r="14" fill="#0A0A0A" />
    {/* Lens glass */}
    <circle cx="100" cy="92" r="11" fill="#0D1B2A" />
    <circle cx="100" cy="92" r="8" fill="#0A2540" />
    {/* Lens highlight */}
    <circle cx="94" cy="87" r="3" fill="white" opacity="0.2" />
    <circle cx="96" cy="88" r="1.5" fill="white" opacity="0.4" />
    {/* Recording indicator */}
    <circle cx="128" cy="80" r="5" fill="#EF4444" opacity="0.85" />
    <circle cx="128" cy="80" r="3" fill="#FF6B6B" />
    {/* Logitech style bumps */}
    <circle cx="70" cy="92" r="4" fill="#1A1A1A" />
    <circle cx="130" cy="92" r="4" fill="#1A1A1A" />
    {/* Mic holes */}
    <circle cx="76" cy="99" r="1.5" fill="#333" />
    <circle cx="82" cy="101" r="1.5" fill="#333" />
    <circle cx="118" cy="99" r="1.5" fill="#333" />
    <circle cx="124" cy="101" r="1.5" fill="#333" />
  </svg>
);

export const Keyboard = () => (
  <svg
    viewBox="0 76 200 86"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {/* Shadow */}
    <rect x="18" y="154" width="164" height="6" rx="3" fill="#00000025" />
    {/* Body */}
    <rect x="16" y="80" width="168" height="72" rx="10" fill="#2D2D2D" />
    <rect x="18" y="82" width="164" height="68" rx="9" fill="#333" />
    {/* Top edge highlight */}
    <rect x="18" y="82" width="164" height="4" rx="4" fill="#444" />
    {/* Key rows — simplified blocks */}
    {/* Row 1 – function keys */}
    <rect x="24" y="90" width="152" height="10" rx="3" fill="#2A2A2A" />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
      <rect
        key={i}
        x={26 + i * 12}
        y={91}
        width={10}
        height={8}
        rx={2}
        fill="#3D3D3D"
      />
    ))}
    {/* Row 2 – number row */}
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
      <rect
        key={i}
        x={24 + i * 11.5}
        y={104}
        width={10}
        height={10}
        rx={2}
        fill="#3D3D3D"
      />
    ))}
    {/* Backspace */}
    <rect x="172" y="104" width="20" height="10" rx="2" fill="#3D3D3D" />
    {/* Row 3 – QWERTY */}
    <rect x="24" y="118" width="16" height="10" rx="2" fill="#3D3D3D" />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
      <rect
        key={i}
        x={44 + i * 11.8}
        y={118}
        width={10}
        height={10}
        rx={2}
        fill="#3D3D3D"
      />
    ))}
    <rect x="166" y="118" width="26" height="10" rx="2" fill="#3D3D3D" />
    {/* Row 4 – ASDF */}
    <rect x="24" y="132" width="20" height="10" rx="2" fill="#3D3D3D" />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
      <rect
        key={i}
        x={48 + i * 11.8}
        y={132}
        width={10}
        height={10}
        rx={2}
        fill="#3D3D3D"
      />
    ))}
    <rect x="162" y="132" width="30" height="10" rx="2" fill="#3D3D3D" />
    {/* Row 5 – space */}
    <rect x="24" y="146" width="24" height="10" rx="2" fill="#3D3D3D" />
    <rect x="52" y="146" width="4" height="10" rx="2" fill="#3D3D3D" />
    <rect x="60" y="146" width="78" height="10" rx="3" fill="#3D3D3D" />
    <rect x="142" y="146" width="4" height="10" rx="2" fill="#3D3D3D" />
    <rect x="150" y="146" width="10" height="10" rx="2" fill="#3D3D3D" />
    {[164, 176].map((x) => (
      <rect
        key={x}
        x={x}
        y={146}
        width="10"
        height="10"
        rx="2"
        fill="#3D3D3D"
      />
    ))}
    {/* MX backlight glow on space bar */}
    <rect
      x="62"
      y="148"
      width="74"
      height="6"
      rx="2"
      fill="#E07A3A"
      opacity="0.15"
    />
    {/* Logitech logo area */}
    <circle cx="100" cy="88" r="3" fill="#555" />
  </svg>
);

// ─── Potted desk plant ───────────────────────────────────────────────────────
const DeskPlant: React.FC = () => (
  <svg
    viewBox="0 0 200 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <defs>
      <radialGradient id="plantPotGrad" cx="50%" cy="30%" r="60%">
        <stop offset="0%" stopColor="#D4845A" />
        <stop offset="100%" stopColor="#8B4513" />
      </radialGradient>
      <radialGradient id="plantSoilGrad" cx="50%" cy="40%" r="55%">
        <stop offset="0%" stopColor="#5C3A1E" />
        <stop offset="100%" stopColor="#3B1F0A" />
      </radialGradient>
    </defs>
    {/* Pot body */}
    <path
      d="M58 160 Q54 200 46 218 H154 Q146 200 142 160 Z"
      fill="url(#plantPotGrad)"
    />
    {/* Pot rim */}
    <ellipse cx="100" cy="160" rx="44" ry="12" fill="#C07040" />
    <ellipse cx="100" cy="156" rx="44" ry="10" fill="#D4845A" />
    {/* Soil */}
    <ellipse cx="100" cy="156" rx="38" ry="7" fill="url(#plantSoilGrad)" />
    {/* Pot highlight stripe */}
    <path
      d="M62 175 Q60 195 55 212"
      stroke="#E8A070"
      strokeWidth="3"
      strokeLinecap="round"
      opacity="0.5"
    />
    {/* Pot base */}
    <ellipse cx="100" cy="218" rx="55" ry="8" fill="#7A3C10" opacity="0.55" />
    {/* Main stem */}
    <path
      d="M100 156 Q98 130 100 95"
      stroke="#4A7C40"
      strokeWidth="4"
      strokeLinecap="round"
    />
    {/* Left large leaf */}
    <path d="M100 120 Q60 95 30 72 Q45 100 78 118 Z" fill="#3A8C35" />
    <path
      d="M100 120 Q60 95 30 72"
      stroke="#2A6C25"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Left leaf midrib */}
    <path
      d="M100 120 Q68 100 30 72"
      stroke="#5ABD50"
      strokeWidth="1"
      opacity="0.6"
    />
    {/* Right large leaf */}
    <path d="M100 108 Q140 82 172 56 Q158 86 118 106 Z" fill="#2D9E28" />
    <path
      d="M100 108 Q140 82 172 56"
      stroke="#1A7E18"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Right leaf midrib */}
    <path
      d="M100 108 Q136 85 172 56"
      stroke="#5ABD50"
      strokeWidth="1"
      opacity="0.6"
    />
    {/* Upper center leaf */}
    <path d="M100 95 Q84 58 80 22 Q102 52 104 90 Z" fill="#34A82E" />
    <path
      d="M100 95 Q84 58 80 22"
      stroke="#248A1E"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Upper center midrib */}
    <path
      d="M100 95 Q91 60 80 22"
      stroke="#6ED466"
      strokeWidth="1"
      opacity="0.55"
    />
    {/* Small sprout left */}
    <path d="M98 140 Q75 125 62 110 Q80 120 96 138 Z" fill="#50B844" />
    {/* Small sprout right */}
    <path d="M102 130 Q122 114 138 100 Q124 118 104 128 Z" fill="#42A838" />
    {/* Leaf holes (monstera splits) */}
    <ellipse
      cx="52"
      cy="90"
      rx="6"
      ry="4"
      fill="transparent"
      stroke="#2A6C25"
      strokeWidth="1"
      opacity="0.4"
    />
    <ellipse
      cx="148"
      cy="74"
      rx="5"
      ry="3.5"
      fill="transparent"
      stroke="#1A7E18"
      strokeWidth="1"
      opacity="0.4"
    />
    {/* Ground shadow */}
    <ellipse cx="100" cy="222" rx="52" ry="7" fill="#00000020" />
  </svg>
);

// ─── Illustration map by product ID ───────────────────────────────────────────

const ILLUSTRATIONS: Record<string, React.FC> = {
  "desk-standing": DeskStanding,
  "desk-minimal": DeskMinimal,
  "desk-corner": DeskCorner,
  "chair-mesh": ChairMesh,
  "chair-executive": ChairExecutive,
  "chair-task": ChairTask,
  "monitor-single": MonitorSingle,
  "monitor-dual": MonitorDual,
  "lamp-desk": LightBar,
  "webcam-4k": Webcam,
  "keyboard-set": Keyboard,
  "plant-desk": DeskPlant,
};

interface ProductIllustrationProps {
  productId: string;
  className?: string;
}

export default function ProductIllustration({
  productId,
  className = "",
}: ProductIllustrationProps) {
  const Illustration = ILLUSTRATIONS[productId];
  if (!Illustration) {
    return (
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full ${className}`}
      >
        <rect
          x="40"
          y="40"
          width="120"
          height="120"
          rx="16"
          fill="#F5F0E8"
          stroke="#E0D0B8"
          strokeWidth="2"
        />
        <text x="100" y="108" textAnchor="middle" fontSize="32" fill="#C4A882">
          ?
        </text>
      </svg>
    );
  }
  return (
    <div className={`w-full h-full ${className}`}>
      <Illustration />
    </div>
  );
}
