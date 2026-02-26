"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { formatIDR } from "@/data/products";

interface FormState {
  name: string;
  email: string;
  phone: string;
  startDate: string;
  duration: string;
  notes: string;
}

const DURATIONS = [
  "1 week",
  "2 weeks",
  "1 month",
  "3 months",
  "6 months",
  "1 year",
];

export default function CheckoutSummary() {
  const router = useRouter();
  const { selectedItems, monthlyTotal, clearWorkspace } = useWorkspaceStore();
  const [submitted, setSubmitted] = useState(false);
  const [bookingRef] = useState(
    () => "MON-" + Math.random().toString(36).substring(2, 7).toUpperCase(),
  );

  const items = selectedItems();
  const total = monthlyTotal();

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    startDate: "",
    duration: "1 month",
    notes: "",
  });

  const [errors, setErrors] = useState<Partial<FormState>>({});

  // Redirect if no items
  useEffect(() => {
    if (items.length === 0 && !submitted) {
      router.push("/");
    }
  }, [items, submitted, router]);

  const validate = (): boolean => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      e.email = "Valid email required";
    if (!form.startDate) e.startDate = "Start date is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    console.log("Order submitted:", { form, items, total, bookingRef });
    setSubmitted(true);
    clearWorkspace();
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-screen flex items-center justify-center bg-[#FAFAF7] px-4"
      >
        <div className="max-w-md w-full text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
              delay: 0.2,
            }}
            className="text-7xl mb-6"
          >
            🎉
          </motion.div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3">
            You&apos;re all set!
          </h1>
          <p className="text-gray-500 mb-2">
            Your workspace is being prepared for Bali.
          </p>
          <div className="inline-block bg-orange-50 border border-orange-200 rounded-xl px-5 py-3 mb-6">
            <p className="text-xs text-gray-500 mb-0.5">Booking reference</p>
            <p className="text-2xl font-extrabold text-[#E07A3A] tracking-wider">
              {bookingRef}
            </p>
          </div>
          <p className="text-sm text-gray-500 mb-8">
            We&apos;ll send a confirmation to <strong>{form.email}</strong>{" "}
            shortly.
          </p>
          <button
            onClick={() => router.push("/")}
            className="bg-[#E07A3A] text-white font-bold px-8 py-3 rounded-xl hover:bg-[#D06A2A] transition-colors"
          >
            Build another setup
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAF7]">
      {/* Nav */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-black/[0.06]">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M10 3L5 8l5 5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to builder
          </button>
          <span className="text-sm font-bold text-gray-900">
            <span className="text-[#E07A3A]">monis</span>.rent
          </span>
          <div className="w-16" />
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">
            Review your workspace
          </h1>
          <p className="text-gray-500 mt-1">
            One last look before we set it up for you in Bali.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Order summary */}
          <div>
            <div className="bg-white rounded-2xl shadow-sm border border-black/[0.06] overflow-hidden mb-6">
              <div className="px-6 py-4 border-b border-black/[0.06]">
                <h2 className="font-bold text-gray-900">Selected items</h2>
              </div>
              <div className="divide-y divide-black/[0.06]">
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-4 px-6 py-4"
                    >
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 text-sm">
                          {item.name}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                          {item.description}
                        </p>
                        <span className="inline-block mt-1 text-[0.65rem] px-2 py-0.5 rounded-full bg-stone-100 text-gray-500 capitalize">
                          {item.category}
                        </span>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="font-bold text-gray-900">
                          {formatIDR(item.price)}
                        </p>
                        <p className="text-xs text-gray-400">per month</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              <div className="px-6 py-4 bg-orange-50 border-t border-orange-100">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-700">
                    Monthly total
                  </span>
                  <span className="text-2xl font-extrabold text-[#E07A3A]">
                    {formatIDR(total)}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  All items · Delivered & set up in Bali
                </p>
              </div>
            </div>

            {/* Perks */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: "🚚", title: "Free delivery", desc: "Bali-wide" },
                { icon: "🔧", title: "Full setup", desc: "We assemble" },
                { icon: "↩️", title: "Easy return", desc: "Cancel anytime" },
              ].map((perk) => (
                <div
                  key={perk.title}
                  className="bg-white rounded-xl p-3 text-center border border-black/[0.06]"
                >
                  <div className="text-2xl mb-1">{perk.icon}</div>
                  <p className="text-xs font-semibold text-gray-800">
                    {perk.title}
                  </p>
                  <p className="text-[0.65rem] text-gray-500">{perk.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Contact form */}
          <div>
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl shadow-sm border border-black/[0.06] overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-black/[0.06]">
                <h2 className="font-bold text-gray-900">Your details</h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  We&apos;ll use this to confirm your booking
                </p>
              </div>
              <div className="px-6 py-5 space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Full name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    placeholder="Alex Nomad"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-colors
                      ${errors.name ? "border-red-300 bg-red-50" : "border-black/[0.12] focus:border-[#E07A3A] focus:ring-1 focus:ring-[#E07A3A]/30"}`}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                    placeholder="alex@email.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-colors
                      ${errors.email ? "border-red-300 bg-red-50" : "border-black/[0.12] focus:border-[#E07A3A] focus:ring-1 focus:ring-[#E07A3A]/30"}`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, phone: e.target.value }))
                    }
                    placeholder="+62 800 0000 0000"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-black/[0.12] focus:border-[#E07A3A] focus:ring-1 focus:ring-[#E07A3A]/30 text-sm outline-none transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Start date */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Start date *
                    </label>
                    <input
                      type="date"
                      value={form.startDate}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, startDate: e.target.value }))
                      }
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-colors
                        ${errors.startDate ? "border-red-300 bg-red-50" : "border-black/[0.12] focus:border-[#E07A3A] focus:ring-1 focus:ring-[#E07A3A]/30"}`}
                    />
                    {errors.startDate && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.startDate}
                      </p>
                    )}
                  </div>

                  {/* Duration */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Duration
                    </label>
                    <select
                      value={form.duration}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, duration: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/[0.12] focus:border-[#E07A3A] focus:ring-1 focus:ring-[#E07A3A]/30 text-sm outline-none transition-colors bg-white"
                    >
                      {DURATIONS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Notes (optional)
                  </label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, notes: e.target.value }))
                    }
                    placeholder="Delivery address, floor, special requests..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-black/[0.12] focus:border-[#E07A3A] focus:ring-1 focus:ring-[#E07A3A]/30 text-sm outline-none transition-colors resize-none"
                  />
                </div>
              </div>

              <div className="px-6 pb-6">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full py-4 bg-[#E07A3A] text-white font-bold rounded-xl text-sm shadow-lg shadow-orange-300/40 hover:bg-[#D06A2A] transition-colors"
                >
                  Confirm & Rent — {formatIDR(total)}/mo
                </motion.button>
                <p className="text-[0.65rem] text-gray-400 text-center mt-2.5">
                  By confirming you agree to our terms. No upfront payment
                  required.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
