"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Write",
    body: "Type or paste anything — a rough idea, a draft, a message. No formatting required.",
  },
  {
    number: "02",
    title: "Choose",
    body: "Select your platform and tone. LinkedIn professional, WhatsApp casual, Twitter punchy — you decide.",
  },
  {
    number: "03",
    title: "Transform",
    body: "Shapely AI rewrites your content instantly. Optimized, polished, and ready to publish.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-bold tracking-widest text-[#5865F2] uppercase mb-3 block">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#191C1D]">
            Three steps to perfect content
          </h2>
        </motion.div>

        <div className="relative flex flex-col md:flex-row gap-8 md:gap-0">
          {/* Dashed connector (desktop only) */}
          <div className="hidden md:block absolute top-12 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] border-t-2 border-dashed border-[#5865F2]/20 pointer-events-none" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="flex-1 relative flex flex-col items-center text-center px-6"
            >
              {/* Step number bubble */}
              <div className="w-24 h-24 rounded-full bg-white border-2 border-[#5865F2]/20 flex items-center justify-center mb-6 relative z-10 shadow-sm">
                <span className="text-3xl font-bold bg-gradient-to-r from-[#5865F2] to-[#571BC1] bg-clip-text text-transparent">
                  {step.number}
                </span>
              </div>

              <div className="bg-white border border-black/8 rounded-2xl p-6 w-full shadow-sm">
                <h3 className="text-[#191C1D] font-bold text-xl mb-2">{step.title}</h3>
                <p className="text-[#434656] text-sm leading-relaxed">{step.body}</p>
              </div>

              {/* Mobile arrow between steps */}
              {i < steps.length - 1 && (
                <div className="md:hidden text-gray-300 text-2xl my-2">↓</div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
