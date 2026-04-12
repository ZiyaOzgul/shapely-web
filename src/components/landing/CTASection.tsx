"use client";

import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden py-24 px-6 bg-gradient-to-br from-[#5865F2] to-[#571BC1]">
      {/* Subtle radial overlay for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 50% 120%, rgba(0,0,0,0.25) 0%, transparent 70%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative max-w-2xl mx-auto text-center"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Ready to transform your communication?
        </h2>
        <p className="text-white/70 text-lg mb-10">
          Join professionals, creators, and teams who write smarter with
          Shapely AI.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <a
            href="#"
            className="bg-white text-[#571BC1] font-bold rounded-full px-8 py-4 text-base hover:bg-white/90 transition-colors"
          >
            Download on App Store
          </a>
          <a
            href="#"
            className="bg-white/15 border border-white/30 text-white font-bold rounded-full px-8 py-4 text-base hover:bg-white/25 transition-colors"
          >
            Get it on Google Play
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/60 font-medium">
          <span>Free to start</span>
          <span className="text-white/30">·</span>
          <span>Pro plan available</span>
          <span className="text-white/30">·</span>
          <span>AI powered</span>
        </div>
      </motion.div>
    </section>
  );
}
