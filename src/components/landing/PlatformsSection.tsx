"use client";

import { motion } from "framer-motion";
import {
  SiX,
  SiWhatsapp,
  SiInstagram,
  SiYoutube,
  SiSlack,
  SiMedium,
} from "react-icons/si";
import { Mail, PenLine, FileText, FilePen, TrendingUp } from "lucide-react";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const platforms = [
  { name: "LinkedIn",     color: "#0A66C2", icon: <LinkedInIcon className="w-5 h-5" /> },
  { name: "Twitter / X",  color: "#000000", icon: <SiX         className="w-5 h-5" /> },
  { name: "WhatsApp",     color: "#25D366", icon: <SiWhatsapp  className="w-5 h-5" /> },
  { name: "Instagram",    color: "#E1306C", icon: <SiInstagram className="w-5 h-5" /> },
  { name: "YouTube",      color: "#FF0000", icon: <SiYoutube   className="w-5 h-5" /> },
  { name: "Email",        color: "#8B5CF6", icon: <Mail        size={20} /> },
  { name: "Slack",        color: "#E01E5A", icon: <SiSlack     className="w-5 h-5" /> },
  { name: "Medium",       color: "#6B7280", icon: <SiMedium    className="w-5 h-5" /> },
  { name: "Blog",         color: "#F59E0B", icon: <PenLine     size={20} /> },
  { name: "CV",           color: "#2563EB", icon: <FileText    size={20} /> },
  { name: "Cover Letter", color: "#7C3AED", icon: <FilePen     size={20} /> },
  { name: "Boss Update",  color: "#B45309", icon: <TrendingUp  size={20} /> },
];

export default function PlatformsSection() {
  return (
    <section id="platforms" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-bold tracking-widest text-[#5865F2] uppercase mb-3 block">
            Platforms
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#191C1D] mb-4">
            Write once, publish everywhere
          </h2>
          <p className="text-[#434656] text-lg max-w-2xl mx-auto">
            Shapely understands every platform&apos;s unwritten rules — character
            limits, audience expectations, formatting norms, and tone.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {platforms.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex flex-col items-center gap-3 rounded-2xl p-4 border cursor-default transition-transform hover:scale-105 duration-200"
              style={{
                background: `${p.color}10`,
                borderColor: `${p.color}30`,
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: `${p.color}20`, color: p.color }}
              >
                {p.icon}
              </div>
              <span
                className="text-xs font-semibold text-center leading-tight"
                style={{ color: p.color }}
              >
                {p.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
