"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "We Watch Everything",
    desc: "Our team reviews hundreds of Pilates videos across YouTube, evaluating form cues, instruction quality, and pacing.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="2" />
        <path d="M11 10l7 4-7 4V10z" fill="currentColor" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Score & Categorize",
    desc: "Each video receives a curator score (0–100) based on instruction clarity, exercise variety, production quality, and safety.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3l3 7h7l-5.5 4.5 2 7L14 17l-6.5 4.5 2-7L4 10h7l3-7z" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Match to You",
    desc: "Tell us your level, goals, and available time. Our scoring engine re-ranks every video to fit your unique needs.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="2" />
        <path d="M10 14l3 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-petal">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-body text-xs font-semibold tracking-widest uppercase text-rose-400 mb-4 block">
            Our Process
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            How <span className="text-gradient">curation</span> works
          </h2>
          <p className="font-body text-gray-400 text-lg max-w-lg mx-auto">
            Not another algorithm. Real humans evaluating real workouts.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-rose-100/50 hover:border-rose-200 transition-all hover:shadow-lg hover:shadow-rose-50"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-100 to-rose-200 flex items-center justify-center text-rose-500 mb-5">
                {step.icon}
              </div>
              <span className="font-display text-5xl font-bold text-rose-100 absolute top-6 right-8">
                {step.num}
              </span>
              <h3 className="font-display text-xl font-semibold text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="font-body text-gray-500 leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
