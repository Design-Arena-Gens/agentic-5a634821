"use client";

import { motion } from "framer-motion";

interface CompositionGuideProps {
  type: "thirds" | "golden";
}

export default function CompositionGuide({ type }: CompositionGuideProps) {
  if (type === "thirds") {
    return (
      <motion.svg
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 w-full h-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Vertical lines */}
        <line x1="33.33%" y1="0" x2="33.33%" y2="100%" stroke="#ffffff" strokeWidth="1" />
        <line x1="66.66%" y1="0" x2="66.66%" y2="100%" stroke="#ffffff" strokeWidth="1" />
        {/* Horizontal lines */}
        <line x1="0" y1="33.33%" x2="100%" y2="33.33%" stroke="#ffffff" strokeWidth="1" />
        <line x1="0" y1="66.66%" x2="100%" y2="66.66%" stroke="#ffffff" strokeWidth="1" />
        {/* Intersection points */}
        <circle cx="33.33%" cy="33.33%" r="4" fill="#ffffff" />
        <circle cx="66.66%" cy="33.33%" r="4" fill="#ffffff" />
        <circle cx="33.33%" cy="66.66%" r="4" fill="#ffffff" />
        <circle cx="66.66%" cy="66.66%" r="4" fill="#ffffff" />
      </motion.svg>
    );
  }

  // Golden ratio guide
  const phi = 1.618;
  const goldenLeft = (1 / phi) * 100;
  const goldenRight = 100 - goldenLeft;
  const goldenTop = (1 / phi) * 100;
  const goldenBottom = 100 - goldenTop;

  return (
    <motion.svg
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.4 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Vertical lines */}
      <line x1={`${goldenLeft}%`} y1="0" x2={`${goldenLeft}%`} y2="100%" stroke="#ffd700" strokeWidth="1" />
      <line x1={`${goldenRight}%`} y1="0" x2={`${goldenRight}%`} y2="100%" stroke="#ffd700" strokeWidth="1" />
      {/* Horizontal lines */}
      <line x1="0" y1={`${goldenTop}%`} x2="100%" y2={`${goldenTop}%`} stroke="#ffd700" strokeWidth="1" />
      <line x1="0" y1={`${goldenBottom}%`} x2="100%" y2={`${goldenBottom}%`} stroke="#ffd700" strokeWidth="1" />
      {/* Intersection points */}
      <circle cx={`${goldenLeft}%`} cy={`${goldenTop}%`} r="4" fill="#ffd700" />
      <circle cx={`${goldenRight}%`} cy={`${goldenTop}%`} r="4" fill="#ffd700" />
      <circle cx={`${goldenLeft}%`} cy={`${goldenBottom}%`} r="4" fill="#ffd700" />
      <circle cx={`${goldenRight}%`} cy={`${goldenBottom}%`} r="4" fill="#ffd700" />
    </motion.svg>
  );
}
