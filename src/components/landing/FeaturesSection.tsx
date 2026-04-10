"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  LayoutGrid,
  SlidersHorizontal,
  Clock,
  SunMoon,
  Globe,
} from "lucide-react";

const features = [
  {
    icon: <Sparkles size={20} className="text-white" />,
    title: "AI-Powered Rewriting",
    body: "Advanced AI understands context and rewrites your text optimally for every platform's unique style and character limits.",
  },
  {
    icon: <LayoutGrid size={20} className="text-white" />,
    title: "12 Platform Destinations",
    body: "From LinkedIn professional posts to WhatsApp casual messages, Email to YouTube descriptions — fully covered.",
  },
  {
    icon: <SlidersHorizontal size={20} className="text-white" />,
    title: "3 Tone Modes",
    body: "Professional for business. Creative for standout content. Friendly for human connection. One tap to switch.",
  },
  {
    icon: <Clock size={20} className="text-white" />,
    title: "Content History",
    body: "Every transformation is saved. Review, copy, or refine past results at any time with full cloud sync.",
  },
  {
    icon: <SunMoon size={20} className="text-white" />,
    title: "Dark & Light Mode",
    body: "A beautiful interface that adapts to your preference — the deep navy dark theme or a clean light mode.",
  },
  {
    icon: <Globe size={20} className="text-white" />,
    title: "5 Languages",
    body: "Available in English, Turkish, German, French, and Spanish. Your language, your platform, your voice.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-bold tracking-widest text-[#5865F2] uppercase mb-3 block">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#191C1D] mb-4">
            Everything you need to communicate perfectly
          </h2>
          <p className="text-[#434656] text-lg max-w-2xl mx-auto">
            Stop rewriting the same message for every platform. Shapely handles
            the translation between your ideas and what each audience expects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#F8F9FA] border border-black/8 rounded-2xl p-6 hover:border-[#5865F2]/30 hover:shadow-lg hover:shadow-[#5865F2]/5 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5865F2] to-[#571BC1] flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="text-[#191C1D] font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-[#434656] text-sm leading-relaxed">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
