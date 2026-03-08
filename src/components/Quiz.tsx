"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Difficulty, Focus, videos, calculatePersonalScore } from "@/data/videos";
import ScoreBadge from "./ScoreBadge";
import Link from "next/link";

type Step = "difficulty" | "focus" | "duration" | "results";

export default function Quiz() {
  const [step, setStep] = useState<Step>("difficulty");
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [focusAreas, setFocusAreas] = useState<Focus[]>([]);
  const [maxDuration, setMaxDuration] = useState<number | null>(null);

  const toggleFocus = (f: Focus) => {
    setFocusAreas((prev) =>
      prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]
    );
  };

  const getResults = () => {
    return videos
      .map((v) => ({
        video: v,
        score: calculatePersonalScore(v, {
          difficulty: difficulty ?? undefined,
          focusAreas: focusAreas.length > 0 ? focusAreas : undefined,
          maxDuration: maxDuration ?? undefined,
        }),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  };

  const diffOptions: { value: Difficulty; label: string; desc: string }[] = [
    { value: "beginner", label: "Beginner", desc: "New to Pilates or returning after a break" },
    { value: "intermediate", label: "Intermediate", desc: "Comfortable with fundamentals, ready for more" },
    { value: "advanced", label: "Advanced", desc: "Experienced practitioner seeking challenge" },
  ];

  const focusOptions: { value: Focus; label: string }[] = [
    { value: "core", label: "Core Strength" },
    { value: "full-body", label: "Full Body" },
    { value: "flexibility", label: "Flexibility" },
    { value: "arms", label: "Arms & Upper Body" },
    { value: "legs", label: "Legs & Glutes" },
    { value: "back", label: "Back Health" },
    { value: "posture", label: "Posture" },
  ];

  const durationOptions = [
    { value: 15, label: "15 min", desc: "Quick session" },
    { value: 25, label: "25 min", desc: "Moderate" },
    { value: 35, label: "35 min", desc: "Full session" },
    { value: 60, label: "45+ min", desc: "Extended" },
  ];

  const slideVariants = {
    enter: { opacity: 0, x: 40 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 },
  };

  return (
    <section id="quiz" className="py-20 sm:py-28">
      <div className="max-w-2xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="font-body text-xs font-semibold tracking-widest uppercase text-rose-400 mb-4 block">
            Personalized
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Find your <span className="text-gradient">perfect flow</span>
          </h2>
          <p className="font-body text-gray-400 text-lg">
            Answer 3 quick questions and we&apos;ll match you with your ideal sessions.
          </p>
        </motion.div>

        {/* Progress */}
        {step !== "results" && (
          <div className="flex gap-2 mb-10 max-w-xs mx-auto">
            {(["difficulty", "focus", "duration"] as Step[]).map((s, i) => (
              <div
                key={s}
                className={`h-1 flex-1 rounded-full transition-all ${
                  (["difficulty", "focus", "duration"] as Step[]).indexOf(step) >= i
                    ? "bg-rose-400"
                    : "bg-rose-100"
                }`}
              />
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* Step 1: Difficulty */}
          {step === "difficulty" && (
            <motion.div
              key="difficulty"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <h3 className="font-display text-xl font-semibold text-center mb-6">
                What&apos;s your experience level?
              </h3>
              {diffOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    setDifficulty(opt.value);
                    setStep("focus");
                  }}
                  className={`w-full text-left p-5 rounded-2xl border-2 transition-all hover:-translate-y-0.5 ${
                    difficulty === opt.value
                      ? "border-rose-400 bg-rose-50"
                      : "border-rose-100 bg-white hover:border-rose-300"
                  }`}
                >
                  <span className="font-display text-lg font-semibold text-gray-900 block">
                    {opt.label}
                  </span>
                  <span className="font-body text-sm text-gray-400">{opt.desc}</span>
                </button>
              ))}
            </motion.div>
          )}

          {/* Step 2: Focus */}
          {step === "focus" && (
            <motion.div
              key="focus"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <h3 className="font-display text-xl font-semibold text-center mb-6">
                What do you want to focus on?
              </h3>
              <p className="font-body text-sm text-gray-400 text-center mb-6">
                Select one or more areas
              </p>
              <div className="flex flex-wrap gap-3 justify-center mb-8">
                {focusOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => toggleFocus(opt.value)}
                    className={`font-body text-sm font-medium px-5 py-3 rounded-full transition-all ${
                      focusAreas.includes(opt.value)
                        ? "bg-rose-500 text-white shadow-md shadow-rose-200"
                        : "bg-white text-gray-600 border border-rose-100 hover:border-rose-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setStep("difficulty")}
                  className="font-body text-sm px-6 py-3 rounded-full border border-rose-200 text-gray-500 hover:bg-rose-50 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep("duration")}
                  className="font-body text-sm font-semibold px-8 py-3 rounded-full bg-gradient-to-r from-rose-400 to-rose-500 text-white shadow-md shadow-rose-200 hover:shadow-lg transition-all"
                >
                  Next
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Duration */}
          {step === "duration" && (
            <motion.div
              key="duration"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <h3 className="font-display text-xl font-semibold text-center mb-6">
                How much time do you have?
              </h3>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {durationOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setMaxDuration(opt.value);
                      setStep("results");
                    }}
                    className={`p-5 rounded-2xl border-2 transition-all hover:-translate-y-0.5 text-center ${
                      maxDuration === opt.value
                        ? "border-rose-400 bg-rose-50"
                        : "border-rose-100 bg-white hover:border-rose-300"
                    }`}
                  >
                    <span className="font-display text-2xl font-bold text-gray-900 block">
                      {opt.label}
                    </span>
                    <span className="font-body text-sm text-gray-400">{opt.desc}</span>
                  </button>
                ))}
              </div>
              <div className="flex justify-center">
                <button
                  onClick={() => setStep("focus")}
                  className="font-body text-sm px-6 py-3 rounded-full border border-rose-200 text-gray-500 hover:bg-rose-50 transition-all"
                >
                  Back
                </button>
              </div>
            </motion.div>
          )}

          {/* Results */}
          {step === "results" && (
            <motion.div
              key="results"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-rose-400 to-rose-500 mb-4">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M10 14l3 3 5-6" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">
                  Your Top 5 Matches
                </h3>
                <p className="font-body text-gray-400">
                  Personalized scores based on your preferences
                </p>
              </div>

              <div className="space-y-4">
                {getResults().map(({ video, score }, i) => (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link
                      href={`/video/${video.id}`}
                      className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-rose-100 hover:border-rose-200 hover:shadow-lg hover:shadow-rose-50 transition-all group"
                    >
                      <span className="font-display text-2xl font-bold text-rose-200 w-8 text-center">
                        {i + 1}
                      </span>
                      <div className="w-20 h-14 rounded-xl overflow-hidden bg-rose-50 flex-shrink-0">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-display font-semibold text-gray-900 group-hover:text-rose-600 transition-colors truncate">
                          {video.title}
                        </h4>
                        <p className="font-body text-sm text-gray-400">
                          {video.instructor} &middot; {video.duration} min
                        </p>
                      </div>
                      <ScoreBadge score={score} size="sm" />
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="flex gap-3 justify-center mt-8">
                <button
                  onClick={() => {
                    setStep("difficulty");
                    setDifficulty(null);
                    setFocusAreas([]);
                    setMaxDuration(null);
                  }}
                  className="font-body text-sm px-6 py-3 rounded-full border border-rose-200 text-gray-500 hover:bg-rose-50 transition-all"
                >
                  Retake Quiz
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
