"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-b from-petal via-cream to-cream" />
      <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-rose-200/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blush-200/30 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-20 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 font-body text-xs font-semibold tracking-widest uppercase text-rose-500 bg-rose-50 px-4 py-2 rounded-full border border-rose-100 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
              22 Curated Videos
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.08] mb-6"
          >
            Your personal
            <br />
            <span className="text-gradient">Pilates</span> guide,
            <br />
            thoughtfully curated.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="font-body text-lg sm:text-xl text-gray-500 max-w-xl mb-10 leading-relaxed"
          >
            We watch hundreds of Pilates videos so you don&apos;t have to. Every
            session is scored, categorized, and matched to your goals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#quiz"
              className="font-body font-semibold text-center px-8 py-4 rounded-full bg-gradient-to-r from-rose-400 to-rose-500 text-white hover:from-rose-500 hover:to-rose-600 transition-all shadow-lg shadow-rose-200 hover:shadow-xl hover:shadow-rose-300 hover:-translate-y-0.5"
            >
              Find My Perfect Flow
            </a>
            <a
              href="#videos"
              className="font-body font-semibold text-center px-8 py-4 rounded-full border-2 border-rose-200 text-rose-600 hover:bg-rose-50 transition-all"
            >
              Browse All Videos
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-8 mt-16"
          >
            {[
              { num: "22+", label: "Curated videos" },
              { num: "4", label: "Expert instructors" },
              { num: "95", label: "Avg. curator score" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl sm:text-3xl font-bold text-gray-900">
                  {stat.num}
                </div>
                <div className="font-body text-xs sm:text-sm text-gray-400 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
