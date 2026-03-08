"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PilatesVideo } from "@/data/videos";
import ScoreBadge from "./ScoreBadge";

interface Props {
  video: PilatesVideo;
  index: number;
  personalScore?: number;
}

const difficultyColors = {
  beginner: "bg-emerald-50 text-emerald-600 border-emerald-100",
  intermediate: "bg-amber-50 text-amber-600 border-amber-100",
  advanced: "bg-rose-50 text-rose-600 border-rose-100",
};

export default function VideoCard({ video, index, personalScore }: Props) {
  const score = personalScore ?? video.score;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Link
        href={`/video/${video.id}`}
        className="group block bg-white rounded-2xl overflow-hidden border border-rose-100/60 hover:border-rose-200 transition-all duration-300 hover:shadow-xl hover:shadow-rose-100/40 hover:-translate-y-1"
      >
        {/* Thumbnail */}
        <div className="relative aspect-video bg-rose-50 overflow-hidden">
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          {/* Duration badge */}
          <div className="absolute top-3 left-3">
            <span className="font-body text-xs font-bold bg-white/90 backdrop-blur-sm text-gray-700 px-2.5 py-1 rounded-full">
              {video.duration} min
            </span>
          </div>

          {/* Score */}
          <div className="absolute top-3 right-3">
            <ScoreBadge score={score} size="sm" />
          </div>

          {/* Play button on hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-14 h-14 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-lg">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M6 4l12 6-12 6V4z" fill="#E8506A" />
              </svg>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-2.5">
            <span
              className={`font-body text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                difficultyColors[video.difficulty]
              }`}
            >
              {video.difficulty}
            </span>
            {video.focus.slice(0, 2).map((f) => (
              <span
                key={f}
                className="font-body text-[10px] font-semibold uppercase tracking-wider text-gray-400 bg-gray-50 px-2.5 py-1 rounded-full"
              >
                {f}
              </span>
            ))}
          </div>

          <h3 className="font-display text-lg font-semibold text-gray-900 mb-1 group-hover:text-rose-600 transition-colors line-clamp-2">
            {video.title}
          </h3>
          <p className="font-body text-sm text-gray-400">
            {video.instructor}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
