"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { videos } from "@/data/videos";
import ScoreBadge from "@/components/ScoreBadge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const difficultyColors = {
  beginner: "bg-emerald-50 text-emerald-600 border-emerald-200",
  intermediate: "bg-amber-50 text-amber-600 border-amber-200",
  advanced: "bg-rose-50 text-rose-600 border-rose-200",
};

export default function VideoPage() {
  const { id } = useParams();
  const video = videos.find((v) => v.id === id);

  if (!video) {
    return (
      <main>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-display text-3xl font-bold text-gray-900 mb-4">
              Video not found
            </h1>
            <Link
              href="/"
              className="font-body text-rose-500 hover:text-rose-600"
            >
              &larr; Back to collection
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  const related = videos
    .filter(
      (v) =>
        v.id !== video.id &&
        (v.difficulty === video.difficulty ||
          v.focus.some((f) => video.focus.includes(f)))
    )
    .slice(0, 3);

  return (
    <main>
      <Navbar />

      <div className="pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8"
          >
            <Link
              href="/"
              className="font-body text-sm text-gray-400 hover:text-rose-500 transition-colors inline-flex items-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M10 12L6 8l4-4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Back to collection
            </Link>
          </motion.div>

          {/* Video Player */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative aspect-video rounded-3xl overflow-hidden bg-gray-900 shadow-2xl shadow-rose-100/40 mb-10"
          >
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </motion.div>

          {/* Info */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2"
            >
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span
                  className={`font-body text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border ${
                    difficultyColors[video.difficulty]
                  }`}
                >
                  {video.difficulty}
                </span>
                {video.focus.map((f) => (
                  <span
                    key={f}
                    className="font-body text-xs font-semibold uppercase tracking-wider text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100"
                  >
                    {f}
                  </span>
                ))}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                {video.title}
              </h1>
              <p className="font-body text-gray-400 mb-6">
                by <span className="text-gray-600 font-semibold">{video.instructor}</span>
              </p>

              <p className="font-body text-gray-500 text-lg leading-relaxed mb-8">
                {video.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {video.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-body text-xs text-rose-400 bg-rose-50 px-3 py-1.5 rounded-full border border-rose-100"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="bg-white rounded-2xl border border-rose-100 p-6 sticky top-24">
                <div className="flex items-center gap-4 mb-6">
                  <ScoreBadge score={video.score} size="lg" />
                  <div>
                    <p className="font-display text-lg font-bold text-gray-900">
                      Curator Score
                    </p>
                    <p className="font-body text-sm text-gray-400">
                      {video.score >= 93
                        ? "Exceptional"
                        : video.score >= 88
                        ? "Excellent"
                        : "Great"}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 border-t border-rose-50 pt-6">
                  <div className="flex justify-between">
                    <span className="font-body text-sm text-gray-400">Duration</span>
                    <span className="font-body text-sm font-semibold text-gray-700">
                      {video.duration} minutes
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-body text-sm text-gray-400">Level</span>
                    <span className="font-body text-sm font-semibold text-gray-700 capitalize">
                      {video.difficulty}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-body text-sm text-gray-400">Focus</span>
                    <span className="font-body text-sm font-semibold text-gray-700 capitalize">
                      {video.focus.join(", ")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-body text-sm text-gray-400">Equipment</span>
                    <span className="font-body text-sm font-semibold text-gray-700">
                      {video.tags.includes("ring") ? "Pilates Ring" : "Mat Only"}
                    </span>
                  </div>
                </div>

                <a
                  href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center font-body font-semibold mt-6 px-6 py-3.5 rounded-full bg-gradient-to-r from-rose-400 to-rose-500 text-white shadow-md shadow-rose-200 hover:shadow-lg hover:shadow-rose-300 hover:-translate-y-0.5 transition-all"
                >
                  Watch on YouTube
                </a>
              </div>
            </motion.div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-20"
            >
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-8">
                You might also enjoy
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {related.map((r) => (
                  <Link
                    key={r.id}
                    href={`/video/${r.id}`}
                    className="group bg-white rounded-2xl overflow-hidden border border-rose-100 hover:border-rose-200 hover:shadow-xl hover:shadow-rose-100/40 transition-all hover:-translate-y-1"
                  >
                    <div className="aspect-video bg-rose-50 overflow-hidden">
                      <img
                        src={r.thumbnail}
                        alt={r.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-display font-semibold text-gray-900 group-hover:text-rose-600 transition-colors line-clamp-1">
                        {r.title}
                      </h3>
                      <p className="font-body text-sm text-gray-400 mt-1">
                        {r.instructor} &middot; {r.duration} min
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
