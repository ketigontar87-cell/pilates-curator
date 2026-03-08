"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-sm border-b border-rose-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-rose-500 flex items-center justify-center">
              <span className="text-white font-display font-bold text-sm">P</span>
            </div>
            <span className="font-display text-xl font-bold text-gray-900">
              Pilates <span className="text-rose-500">Curator</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#videos" className="font-body text-sm font-medium text-gray-600 hover:text-rose-500 transition-colors">
              Browse
            </a>
            <a href="#how-it-works" className="font-body text-sm font-medium text-gray-600 hover:text-rose-500 transition-colors">
              How It Works
            </a>
            <a href="#quiz" className="font-body text-sm font-medium text-gray-600 hover:text-rose-500 transition-colors">
              Find My Flow
            </a>
            <a
              href="#quiz"
              className="font-body text-sm font-semibold px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-400 to-rose-500 text-white hover:from-rose-500 hover:to-rose-600 transition-all shadow-md shadow-rose-200 hover:shadow-lg hover:shadow-rose-300 hover:-translate-y-0.5"
            >
              Get Started
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 bg-gray-800 transition-all ${menuOpen ? "rotate-45 translate-y-1" : ""}`} />
            <span className={`block w-5 h-0.5 bg-gray-800 transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-gray-800 transition-all ${menuOpen ? "-rotate-45 -translate-y-1" : ""}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-rose-100"
          >
            <div className="px-5 py-6 flex flex-col gap-4">
              <a href="#videos" onClick={() => setMenuOpen(false)} className="font-body text-base text-gray-700 py-2">
                Browse Videos
              </a>
              <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="font-body text-base text-gray-700 py-2">
                How It Works
              </a>
              <a href="#quiz" onClick={() => setMenuOpen(false)} className="font-body text-base font-semibold text-center py-3 rounded-full bg-gradient-to-r from-rose-400 to-rose-500 text-white">
                Find My Flow
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
