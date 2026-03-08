"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { videos, Difficulty, Focus, calculatePersonalScore } from "@/data/videos";
import VideoCard from "./VideoCard";

const difficulties: (Difficulty | "all")[] = ["all", "beginner", "intermediate", "advanced"];
const focusAreas: (Focus | "all")[] = ["all", "core", "full-body", "flexibility", "arms", "legs", "back", "posture"];

interface Props {
  preferences?: {
    difficulty?: Difficulty;
    focusAreas?: Focus[];
    maxDuration?: number;
  };
}

export default function VideoGrid({ preferences }: Props) {
  const [filterDifficulty, setFilterDifficulty] = useState<Difficulty | "all">("all");
  const [filterFocus, setFilterFocus] = useState<Focus | "all">("all");
  const [sortBy, setSortBy] = useState<"score" | "duration" | "newest">("score");

  const filtered = useMemo(() => {
    let result = [...videos];

    if (filterDifficulty !== "all") {
      result = result.filter((v) => v.difficulty === filterDifficulty);
    }
    if (filterFocus !== "all") {
      result = result.filter((v) => v.focus.includes(filterFocus));
    }

    const scored = result.map((v) => ({
      video: v,
      personalScore: preferences
        ? calculatePersonalScore(v, preferences)
        : v.score,
    }));

    if (sortBy === "score") {
      scored.sort((a, b) => b.personalScore - a.personalScore);
    } else if (sortBy === "duration") {
      scored.sort((a, b) => a.video.duration - b.video.duration);
    }

    return scored;
  }, [filterDifficulty, filterFocus, sortBy, preferences]);

  return (
    <section id="videos" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            {preferences ? "Your Personalized Picks" : "Curated Collection"}
          </h2>
          <p className="font-body text-gray-400 text-lg">
            {preferences
              ? "Ranked by how well each video matches your preferences."
              : "Every video handpicked and scored by our team."}
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center mb-10">
          <div className="flex flex-wrap gap-2">
            {difficulties.map((d) => (
              <button
                key={d}
                onClick={() => setFilterDifficulty(d)}
                className={`font-body text-sm font-medium px-4 py-2 rounded-full transition-all ${
                  filterDifficulty === d
                    ? "bg-rose-500 text-white shadow-md shadow-rose-200"
                    : "bg-white text-gray-500 border border-rose-100 hover:border-rose-300"
                }`}
              >
                {d === "all" ? "All Levels" : d.charAt(0).toUpperCase() + d.slice(1)}
              </button>
            ))}
          </div>

          <div className="sm:ml-auto flex gap-2">
            <select
              value={filterFocus}
              onChange={(e) => setFilterFocus(e.target.value as Focus | "all")}
              className="font-body text-sm bg-white border border-rose-100 text-gray-600 rounded-full px-4 py-2 focus:outline-none focus:border-rose-300"
            >
              {focusAreas.map((f) => (
                <option key={f} value={f}>
                  {f === "all" ? "All Focus Areas" : f.charAt(0).toUpperCase() + f.slice(1).replace("-", " ")}
                </option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "score" | "duration" | "newest")}
              className="font-body text-sm bg-white border border-rose-100 text-gray-600 rounded-full px-4 py-2 focus:outline-none focus:border-rose-300"
            >
              <option value="score">Top Scored</option>
              <option value="duration">Shortest First</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${filterDifficulty}-${filterFocus}-${sortBy}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map(({ video, personalScore }, i) => (
              <VideoCard
                key={video.id}
                video={video}
                index={i}
                personalScore={preferences ? personalScore : undefined}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="font-body text-gray-400 text-lg">
              No videos match your filters. Try adjusting your selection.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
