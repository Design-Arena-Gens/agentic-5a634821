"use client";

import { motion } from "framer-motion";
import { Mountain, User, Flower } from "lucide-react";

interface SceneIndicatorProps {
  scene: "landscape" | "portrait" | "macro";
}

export default function SceneIndicator({ scene }: SceneIndicatorProps) {
  const icons = {
    landscape: <Mountain className="w-4 h-4" />,
    portrait: <User className="w-4 h-4" />,
    macro: <Flower className="w-4 h-4" />,
  };

  const labels = {
    landscape: "Landscape",
    portrait: "Portrait",
    macro: "Macro",
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="absolute top-20 right-4 bg-cam-gray/80 backdrop-blur-sm px-3 py-2 rounded-full flex items-center gap-2 border border-cam-border"
    >
      <div className="text-cam-accent">{icons[scene]}</div>
      <span className="text-xs font-semibold text-cam-text">{labels[scene]}</span>
    </motion.div>
  );
}
