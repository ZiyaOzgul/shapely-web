"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F8F9FA]">
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(88,101,242,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 flex flex-col lg:flex-row items-center gap-16">
        {/* Left — copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-[#5865F2]/30 bg-[#5865F2]/8 rounded-full px-4 py-1.5 mb-6">
            <span className="text-[#5865F2] text-sm font-semibold">✦ AI Powered</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#191C1D] leading-tight tracking-tight mb-6">
            Transform your words into{" "}
            <span className="bg-gradient-to-r from-[#5865F2] to-[#571BC1] bg-clip-text text-transparent">
              platform-ready
            </span>{" "}
            content
          </h1>

          <p className="text-[#434656] text-lg leading-relaxed max-w-xl mb-8">
            Powered with Shapely AI — write once, choose your platform and tone.
            LinkedIn, Twitter, WhatsApp, Email and 8 more. 7 tones from
            Professional to Inspirational.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <a
              href="#"
              className="bg-gradient-to-r from-[#5865F2] to-[#571BC1] rounded-full px-8 py-4 text-base font-semibold text-white hover:opacity-90 transition-opacity text-center"
            >
              Download on App Store
            </a>
            <a
              href="#"
              className="border border-black/15 rounded-full px-8 py-4 text-base font-semibold text-[#191C1D] hover:bg-black/5 transition-colors text-center"
            >
              Get it on Google Play
            </a>
            <a
              href="#how-it-works"
              className="border border-black/15 rounded-full px-8 py-4 text-base font-semibold text-[#191C1D] hover:bg-black/5 transition-colors text-center"
            >
              See how it works →
            </a>
          </div>

          {/* Social proof strip */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-400 font-medium">
            <span>12 Platforms</span>
            <span className="text-gray-300">·</span>
            <span>7 Tones</span>
            <span className="text-gray-300">·</span>
            <span>5 Languages</span>
          </div>
        </motion.div>

        {/* Right — mock app UI */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex-shrink-0 w-full max-w-sm lg:max-w-xs xl:max-w-sm"
        >
          <div className="bg-white border border-black/10 rounded-2xl p-5 shadow-xl shadow-black/5">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-[#191C1D] font-semibold text-sm">Shape your content</span>
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#5865F2] to-[#571BC1] flex items-center justify-center">
                <span className="text-white text-xs font-bold">S</span>
              </div>
            </div>

            {/* Platform chips */}
            <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
              {[
                { label: "LinkedIn", color: "#0A66C2" },
                { label: "Twitter", color: "#1DA1F2" },
                { label: "Email", color: "#8B5CF6" },
                { label: "WhatsApp", color: "#25D366" },
              ].map((p) => (
                <span
                  key={p.label}
                  className="shrink-0 rounded-full px-3 py-1 text-xs font-semibold border"
                  style={{
                    background: `${p.color}18`,
                    borderColor: `${p.color}50`,
                    color: p.color,
                  }}
                >
                  {p.label}
                </span>
              ))}
            </div>

            {/* Fake text input */}
            <div className="bg-gray-50 rounded-xl p-3 mb-4 border border-black/5">
              <div className="h-2 bg-black/10 rounded mb-2 w-full" />
              <div className="h-2 bg-black/10 rounded mb-2 w-5/6" />
              <div className="h-2 bg-black/10 rounded w-4/6" />
              <div className="mt-3 text-right text-xs text-gray-400">42 words</div>
            </div>

            {/* Tone selector */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {["Professional", "Friendly", "Formal", "Editorial", "Casual", "Persuasive", "Inspirational"].map((tone, i) => (
                <button
                  key={tone}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold border ${
                    i === 0
                      ? "bg-[#5865F2]/10 border-[#5865F2]/30 text-[#5865F2]"
                      : "border-black/10 text-gray-400"
                  }`}
                >
                  {tone}
                </button>
              ))}
            </div>

            {/* Transform button */}
            <div className="bg-gradient-to-r from-[#5865F2] to-[#571BC1] rounded-xl py-3 text-center text-white text-sm font-semibold">
              Sculpt Text ✦
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
