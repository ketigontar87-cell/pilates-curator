"use client";

interface Props {
  score: number;
  size?: "sm" | "md" | "lg";
}

export default function ScoreBadge({ score, size = "md" }: Props) {
  const getColor = () => {
    if (score >= 93) return "from-rose-400 to-rose-500";
    if (score >= 88) return "from-rose-300 to-rose-400";
    return "from-blush-400 to-blush-500";
  };

  const sizes = {
    sm: "w-10 h-10 text-xs",
    md: "w-14 h-14 text-sm",
    lg: "w-20 h-20 text-lg",
  };

  return (
    <div
      className={`${sizes[size]} rounded-full bg-gradient-to-br ${getColor()} flex items-center justify-center shadow-lg font-body font-bold text-white`}
    >
      {score}
    </div>
  );
}
