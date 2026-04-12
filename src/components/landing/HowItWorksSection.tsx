"use client";

import { motion } from "framer-motion";
import { PenLine, SlidersHorizontal, Sparkles } from "lucide-react";

/* ─── Step data ─────────────────────────────────────────── */
const steps = [
  {
    number: "01",
    icon: <PenLine size={18} className="text-[#5865F2]" />,
    title: "Write",
    body: "Type or paste anything — a rough idea, a draft, a message. No formatting required.",
    details: [
      "Works with bullet points, full paragraphs, or a single sentence",
      "Supports any language or writing style",
      "Nothing gets stored — your content stays private",
    ],
    mockup: <WriteMockup />,
  },
  {
    number: "02",
    icon: <SlidersHorizontal size={18} className="text-[#5865F2]" />,
    title: "Choose",
    body: "Pick from 12 platforms and 7 tones. Every combination produces a different, optimized result.",
    details: [
      "Platform rules applied automatically — character limits, hashtags, formatting",
      "Tones: Professional, Friendly, Formal, Editorial, Casual, Persuasive, Inspirational",
      "Mix and match freely — no restrictions",
    ],
    mockup: <ChooseMockup />,
  },
  {
    number: "03",
    icon: <Sparkles size={18} className="text-[#5865F2]" />,
    title: "Transform",
    body: "Shapely rewrites your content instantly. Copy it and paste directly into the platform.",
    details: [
      "One-tap copy to clipboard",
      "Output is publish-ready — no editing needed",
      "Re-generate as many times as you want",
    ],
    mockup: <TransformMockup />,
  },
];

/* ─── Mockup components ─────────────────────────────────── */
function WriteMockup() {
  return (
    <div className="bg-white border border-black/10 rounded-2xl p-5 shadow-xl shadow-black/5 w-full max-w-sm">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg bg-[#5865F2]/10 flex items-center justify-center">
          <PenLine size={14} className="text-[#5865F2]" />
        </div>
        <span className="text-[#191C1D] font-semibold text-sm">Write your content</span>
      </div>
      <div className="bg-gray-50 rounded-xl p-4 border border-black/5 mb-3">
        <div className="h-2 bg-black/10 rounded mb-2.5 w-full" />
        <div className="h-2 bg-black/10 rounded mb-2.5 w-11/12" />
        <div className="h-2 bg-black/10 rounded mb-2.5 w-4/5" />
        <div className="flex items-center gap-1">
          <div className="h-2 bg-black/10 rounded w-2/5" />
          <div className="h-4 w-0.5 bg-[#5865F2] animate-pulse" />
        </div>
      </div>
      <div className="flex items-center justify-between text-xs text-gray-400">
        <span>Start typing or paste text…</span>
        <span>42 words</span>
      </div>
    </div>
  );
}

function ChooseMockup() {
  const platforms = [
    { label: "LinkedIn", color: "#0A66C2" },
    { label: "Twitter", color: "#1DA1F2" },
    { label: "Email", color: "#8B5CF6" },
    { label: "WhatsApp", color: "#25D366" },
    { label: "Instagram", color: "#E1306C" },
  ];
  const tones = ["Professional", "Friendly", "Formal", "Editorial", "Casual"];

  return (
    <div className="bg-white border border-black/10 rounded-2xl p-5 shadow-xl shadow-black/5 w-full max-w-sm">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg bg-[#5865F2]/10 flex items-center justify-center">
          <SlidersHorizontal size={14} className="text-[#5865F2]" />
        </div>
        <span className="text-[#191C1D] font-semibold text-sm">Choose platform & tone</span>
      </div>

      <p className="text-xs text-gray-400 font-medium mb-2">Platform</p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {platforms.map((p, i) => (
          <span
            key={p.label}
            className="rounded-full px-2.5 py-1 text-xs font-semibold border"
            style={{
              background: i === 0 ? `${p.color}18` : "transparent",
              borderColor: i === 0 ? `${p.color}50` : "rgba(0,0,0,0.1)",
              color: i === 0 ? p.color : "#9CA3AF",
            }}
          >
            {p.label}
          </span>
        ))}
      </div>

      <p className="text-xs text-gray-400 font-medium mb-2">Tone</p>
      <div className="flex flex-wrap gap-1.5">
        {tones.map((t, i) => (
          <span
            key={t}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold border ${
              i === 0
                ? "bg-[#5865F2]/10 border-[#5865F2]/30 text-[#5865F2]"
                : "border-black/10 text-gray-400"
            }`}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function TransformMockup() {
  return (
    <div className="bg-white border border-black/10 rounded-2xl p-5 shadow-xl shadow-black/5 w-full max-w-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#5865F2] to-[#571BC1] flex items-center justify-center">
            <Sparkles size={14} className="text-white" />
          </div>
          <span className="text-[#191C1D] font-semibold text-sm">Your transformed content</span>
        </div>
        <span className="text-xs text-[#5865F2] font-semibold border border-[#5865F2]/30 bg-[#5865F2]/8 rounded-full px-2 py-0.5">LinkedIn</span>
      </div>

      <div className="bg-gray-50 rounded-xl p-4 border border-black/5 mb-4">
        <div className="h-2 bg-black/10 rounded mb-2.5 w-full" />
        <div className="h-2 bg-black/10 rounded mb-2.5 w-10/12" />
        <div className="h-2 bg-black/10 rounded mb-2.5 w-11/12" />
        <div className="h-2 bg-black/10 rounded w-7/12" />
      </div>

      <div className="flex items-center justify-between">
        <button className="text-xs text-gray-400 hover:text-[#191C1D] transition-colors">
          ↺ Re-generate
        </button>
        <button className="flex items-center gap-1.5 bg-gradient-to-r from-[#5865F2] to-[#571BC1] text-white text-xs font-semibold rounded-full px-4 py-2">
          Copy ✓
        </button>
      </div>
    </div>
  );
}

/* ─── Main section ──────────────────────────────────────── */
export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-bold tracking-widest text-[#5865F2] uppercase mb-3 block">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#191C1D]">
            Three steps to perfect content
          </h2>
        </motion.div>

        <div className="flex flex-col gap-20">
          {steps.map((step, i) => {
            const isEven = i % 2 === 1;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.05 }}
                className={`flex flex-col ${isEven ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-12`}
              >
                {/* Text side */}
                <div className="flex-1 flex flex-col">
                  {/* Step number + icon */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-white border-2 border-[#5865F2]/20 flex items-center justify-center shadow-sm">
                      {step.icon}
                    </div>
                    <span className="text-xs font-bold text-[#5865F2] tracking-widest uppercase">
                      Step {step.number}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#191C1D] mb-3">{step.title}</h3>
                  <p className="text-[#434656] leading-relaxed mb-6">{step.body}</p>

                  <ul className="flex flex-col gap-3">
                    {step.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5 text-sm text-[#6B7280]">
                        <span className="mt-0.5 text-[#5865F2] shrink-0 font-bold">✦</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mockup side */}
                <div className="flex-1 flex justify-center">
                  {step.mockup}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
