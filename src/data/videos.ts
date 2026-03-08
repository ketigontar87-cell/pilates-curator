export type Difficulty = "beginner" | "intermediate" | "advanced";
export type Focus = "core" | "full-body" | "flexibility" | "arms" | "legs" | "back" | "posture";

export interface PilatesVideo {
  id: string;
  title: string;
  instructor: string;
  duration: number; // minutes
  difficulty: Difficulty;
  focus: Focus[];
  description: string;
  youtubeId: string;
  thumbnail: string;
  score: number; // 0-100 curator score
  tags: string[];
}

export const videos: PilatesVideo[] = [
  {
    id: "1",
    title: "Classical Mat Pilates Flow",
    instructor: "Jessica Valant",
    duration: 30,
    difficulty: "intermediate",
    focus: ["core", "full-body"],
    description: "A flowing classical mat Pilates routine that targets deep core muscles with traditional exercises like the Hundred, Roll Up, and Swan.",
    youtubeId: "K56Z12XNQ5c",
    thumbnail: "https://img.youtube.com/vi/K56Z12XNQ5c/maxresdefault.jpg",
    score: 96,
    tags: ["classical", "mat", "flow"],
  },
  {
    id: "2",
    title: "Pilates for Beginners — Full Body",
    instructor: "Move With Nicole",
    duration: 25,
    difficulty: "beginner",
    focus: ["full-body", "core"],
    description: "Perfect introduction to Pilates fundamentals. Learn proper breathing, alignment, and foundational movements for a strong practice.",
    youtubeId: "K-VaJKBfJJI",
    thumbnail: "https://img.youtube.com/vi/K-VaJKBfJJI/maxresdefault.jpg",
    score: 94,
    tags: ["beginner-friendly", "fundamentals", "mat"],
  },
  {
    id: "3",
    title: "30-Min Pilates for a Strong Core",
    instructor: "Lottie Murphy",
    duration: 30,
    difficulty: "intermediate",
    focus: ["core"],
    description: "Intense core-focused session with creative variations on classic Pilates abdominal exercises. Expect to feel the burn.",
    youtubeId: "Yb-MfO7pXYE",
    thumbnail: "https://img.youtube.com/vi/Yb-MfO7pXYE/maxresdefault.jpg",
    score: 93,
    tags: ["core", "intense", "mat"],
  },
  {
    id: "4",
    title: "Wall Pilates for Beginners",
    instructor: "Rachel's Fit Pilates",
    duration: 20,
    difficulty: "beginner",
    focus: ["legs", "core"],
    description: "Use the wall as your Pilates prop! Great for beginners who need extra support while building strength and stability.",
    youtubeId: "DIMbGmMN_DU",
    thumbnail: "https://img.youtube.com/vi/DIMbGmMN_DU/maxresdefault.jpg",
    score: 91,
    tags: ["wall", "supportive", "accessible"],
  },
  {
    id: "5",
    title: "Pilates for Flexibility & Mobility",
    instructor: "Jessica Valant",
    duration: 35,
    difficulty: "beginner",
    focus: ["flexibility", "back"],
    description: "Gentle stretching meets Pilates strength for improved range of motion. Ideal for tight hips, hamstrings, and shoulders.",
    youtubeId: "L_xrDAtykMI",
    thumbnail: "https://img.youtube.com/vi/L_xrDAtykMI/maxresdefault.jpg",
    score: 92,
    tags: ["stretching", "mobility", "gentle"],
  },
  {
    id: "6",
    title: "Advanced Pilates Power Workout",
    instructor: "Lottie Murphy",
    duration: 45,
    difficulty: "advanced",
    focus: ["full-body", "core"],
    description: "Challenging full-body Pilates for experienced practitioners. Includes advanced variations like Teaser, Corkscrew, and Boomerang.",
    youtubeId: "qfP82JSxJTw",
    thumbnail: "https://img.youtube.com/vi/qfP82JSxJTw/maxresdefault.jpg",
    score: 95,
    tags: ["advanced", "challenging", "power"],
  },
  {
    id: "7",
    title: "Pilates Arm Toning — No Equipment",
    instructor: "Move With Nicole",
    duration: 15,
    difficulty: "beginner",
    focus: ["arms"],
    description: "Targeted arm workout using Pilates principles. Sculpt shoulders, biceps, and triceps with controlled, precise movements.",
    youtubeId: "0ITsYUbN7tg",
    thumbnail: "https://img.youtube.com/vi/0ITsYUbN7tg/maxresdefault.jpg",
    score: 88,
    tags: ["arms", "toning", "no-equipment"],
  },
  {
    id: "8",
    title: "Pilates for Back Pain Relief",
    instructor: "Jessica Valant",
    duration: 20,
    difficulty: "beginner",
    focus: ["back", "core", "flexibility"],
    description: "Therapeutic Pilates routine designed to alleviate back pain through gentle strengthening and spinal mobility exercises.",
    youtubeId: "BSFuBnIDJgo",
    thumbnail: "https://img.youtube.com/vi/BSFuBnIDJgo/maxresdefault.jpg",
    score: 97,
    tags: ["therapeutic", "back-pain", "gentle"],
  },
  {
    id: "9",
    title: "Pilates Inner Thigh & Glute Burn",
    instructor: "Lottie Murphy",
    duration: 25,
    difficulty: "intermediate",
    focus: ["legs", "core"],
    description: "Lower body focused Pilates targeting inner thighs, glutes, and hip stabilizers with mat-based exercises.",
    youtubeId: "HnwTaTXRJxE",
    thumbnail: "https://img.youtube.com/vi/HnwTaTXRJxE/maxresdefault.jpg",
    score: 90,
    tags: ["lower-body", "glutes", "thighs"],
  },
  {
    id: "10",
    title: "Morning Pilates Wake-Up Flow",
    instructor: "Move With Nicole",
    duration: 15,
    difficulty: "beginner",
    focus: ["full-body", "flexibility"],
    description: "Energizing morning routine that wakes up every muscle group. Start your day with mindful movement and deep breathing.",
    youtubeId: "g_tea8ZNSwA",
    thumbnail: "https://img.youtube.com/vi/g_tea8ZNSwA/maxresdefault.jpg",
    score: 93,
    tags: ["morning", "energizing", "gentle"],
  },
  {
    id: "11",
    title: "Pilates Posture Correction Routine",
    instructor: "Jessica Valant",
    duration: 20,
    difficulty: "beginner",
    focus: ["posture", "back"],
    description: "Fix rounded shoulders and forward head posture with targeted Pilates exercises for upper back and shoulder alignment.",
    youtubeId: "sTxC3J3gQEU",
    thumbnail: "https://img.youtube.com/vi/sTxC3J3gQEU/maxresdefault.jpg",
    score: 95,
    tags: ["posture", "alignment", "upper-back"],
  },
  {
    id: "12",
    title: "Intermediate Pilates Sculpt",
    instructor: "Lottie Murphy",
    duration: 40,
    difficulty: "intermediate",
    focus: ["full-body", "arms", "core"],
    description: "Total body sculpting session that combines classical Pilates with modern variations for lean muscle definition.",
    youtubeId: "Sgigxne-gEI",
    thumbnail: "https://img.youtube.com/vi/Sgigxne-gEI/maxresdefault.jpg",
    score: 91,
    tags: ["sculpt", "toning", "modern"],
  },
  {
    id: "13",
    title: "Pilates for Tight Hips & Hamstrings",
    instructor: "Move With Nicole",
    duration: 25,
    difficulty: "beginner",
    focus: ["flexibility", "legs"],
    description: "Deep hip opening and hamstring lengthening through controlled Pilates stretches. Perfect for desk workers.",
    youtubeId: "RqcOCBb4arc",
    thumbnail: "https://img.youtube.com/vi/RqcOCBb4arc/maxresdefault.jpg",
    score: 89,
    tags: ["hips", "hamstrings", "desk-workers"],
  },
  {
    id: "14",
    title: "Pilates Power Ring Workout",
    instructor: "Lottie Murphy",
    duration: 30,
    difficulty: "intermediate",
    focus: ["full-body", "arms", "legs"],
    description: "Add resistance to your practice with the Pilates ring. Excellent for inner thigh engagement and arm toning.",
    youtubeId: "RJaBi-4KQTU",
    thumbnail: "https://img.youtube.com/vi/RJaBi-4KQTU/maxresdefault.jpg",
    score: 87,
    tags: ["ring", "props", "resistance"],
  },
  {
    id: "15",
    title: "Slow & Controlled Pilates Flow",
    instructor: "Jessica Valant",
    duration: 35,
    difficulty: "intermediate",
    focus: ["core", "flexibility"],
    description: "Emphasis on slow, mindful movement with long holds. Builds deep stabilizer strength and body awareness.",
    youtubeId: "9jIyiNvrVQs",
    thumbnail: "https://img.youtube.com/vi/9jIyiNvrVQs/maxresdefault.jpg",
    score: 94,
    tags: ["slow", "mindful", "controlled"],
  },
  {
    id: "16",
    title: "Advanced Pilates — Teaser Series",
    instructor: "Lottie Murphy",
    duration: 25,
    difficulty: "advanced",
    focus: ["core", "full-body"],
    description: "Master the Pilates Teaser and its variations. This challenging sequence builds exceptional core control and balance.",
    youtubeId: "QnXGGsSMnz0",
    thumbnail: "https://img.youtube.com/vi/QnXGGsSMnz0/maxresdefault.jpg",
    score: 92,
    tags: ["teaser", "balance", "advanced"],
  },
  {
    id: "17",
    title: "Pilates for Runners Recovery",
    instructor: "Jessica Valant",
    duration: 20,
    difficulty: "beginner",
    focus: ["legs", "flexibility", "core"],
    description: "Post-run recovery Pilates targeting IT band, quads, and hip flexors. Prevents injury and improves running form.",
    youtubeId: "YseMaViFeyg",
    thumbnail: "https://img.youtube.com/vi/YseMaViFeyg/maxresdefault.jpg",
    score: 90,
    tags: ["runners", "recovery", "cross-training"],
  },
  {
    id: "18",
    title: "Standing Pilates — No Mat Needed",
    instructor: "Move With Nicole",
    duration: 20,
    difficulty: "beginner",
    focus: ["full-body", "legs", "posture"],
    description: "Full Pilates workout done entirely standing. Great for small spaces or when you don't have a mat available.",
    youtubeId: "J4xiGSgmaeQ",
    thumbnail: "https://img.youtube.com/vi/J4xiGSgmaeQ/maxresdefault.jpg",
    score: 88,
    tags: ["standing", "no-mat", "accessible"],
  },
  {
    id: "19",
    title: "Pilates Abs — The Hundred Challenge",
    instructor: "Lottie Murphy",
    duration: 15,
    difficulty: "intermediate",
    focus: ["core"],
    description: "Variations and progressions of the iconic Hundred exercise. Quick but intense core workout for all levels.",
    youtubeId: "hSgS94yS7H0",
    thumbnail: "https://img.youtube.com/vi/hSgS94yS7H0/maxresdefault.jpg",
    score: 86,
    tags: ["hundred", "abs", "quick"],
  },
  {
    id: "20",
    title: "Evening Wind-Down Pilates",
    instructor: "Move With Nicole",
    duration: 20,
    difficulty: "beginner",
    focus: ["flexibility", "back"],
    description: "Calming Pilates flow to release tension before bed. Focuses on spinal decompression and gentle stretching.",
    youtubeId: "2fjYv4GNoRs",
    thumbnail: "https://img.youtube.com/vi/2fjYv4GNoRs/maxresdefault.jpg",
    score: 91,
    tags: ["evening", "relaxing", "wind-down"],
  },
  {
    id: "21",
    title: "Pilates Side Body Sculpt",
    instructor: "Jessica Valant",
    duration: 25,
    difficulty: "intermediate",
    focus: ["core", "arms"],
    description: "Target obliques, side waist, and lateral stabilizers with side-lying Pilates series and creative plank variations.",
    youtubeId: "XhL0oFaT2ZQ",
    thumbnail: "https://img.youtube.com/vi/XhL0oFaT2ZQ/maxresdefault.jpg",
    score: 89,
    tags: ["obliques", "side-body", "sculpt"],
  },
  {
    id: "22",
    title: "Full Body Reformer-Style Mat Pilates",
    instructor: "Lottie Murphy",
    duration: 40,
    difficulty: "advanced",
    focus: ["full-body", "core", "legs"],
    description: "Reformer-inspired exercises adapted for the mat. Get the studio experience at home with this comprehensive workout.",
    youtubeId: "nzKHEmawryA",
    thumbnail: "https://img.youtube.com/vi/nzKHEmawryA/maxresdefault.jpg",
    score: 93,
    tags: ["reformer-style", "studio", "comprehensive"],
  },
];

export function calculatePersonalScore(
  video: PilatesVideo,
  preferences: {
    difficulty?: Difficulty;
    focusAreas?: Focus[];
    maxDuration?: number;
  }
): number {
  let score = video.score;

  if (preferences.difficulty) {
    if (video.difficulty === preferences.difficulty) score += 5;
    else {
      const levels: Difficulty[] = ["beginner", "intermediate", "advanced"];
      const diff = Math.abs(
        levels.indexOf(video.difficulty) - levels.indexOf(preferences.difficulty)
      );
      score -= diff * 8;
    }
  }

  if (preferences.focusAreas && preferences.focusAreas.length > 0) {
    const overlap = video.focus.filter((f) =>
      preferences.focusAreas!.includes(f)
    ).length;
    score += overlap * 6;
    if (overlap === 0) score -= 10;
  }

  if (preferences.maxDuration && video.duration > preferences.maxDuration) {
    score -= 12;
  }

  return Math.max(0, Math.min(100, score));
}
