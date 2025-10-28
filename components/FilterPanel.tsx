"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";

interface FilterPanelProps {
  selectedFilter: string;
  onSelectFilter: (filter: string) => void;
  onClose: () => void;
}

export default function FilterPanel({ selectedFilter, onSelectFilter, onClose }: FilterPanelProps) {
  const filters = [
    { id: "none", name: "Original", preview: "brightness-100" },
    { id: "vintage", name: "Vintage", preview: "sepia-[0.3] contrast-110" },
    { id: "dramatic", name: "Dramatic", preview: "contrast-125 saturate-110" },
    { id: "cool", name: "Cool", preview: "hue-rotate-15 saturate-90" },
    { id: "warm", name: "Warm", preview: "hue-rotate-[-15deg] saturate-110" },
    { id: "bw", name: "B&W", preview: "grayscale" },
  ];

  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 30, stiffness: 300 }}
      className="absolute bottom-0 left-0 right-0 bg-cam-gray/95 backdrop-blur-lg rounded-t-3xl border-t border-cam-border p-6 z-30"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-cam-text">Filters</h2>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-cam-border flex items-center justify-center"
          aria-label="Close"
        >
          <X className="w-4 h-4 text-cam-text" />
        </motion.button>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {filters.map((filter) => (
          <motion.button
            key={filter.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectFilter(filter.id)}
            className={`relative aspect-square rounded-lg overflow-hidden border-2 ${
              selectedFilter === filter.id ? "border-cam-accent" : "border-cam-border"
            }`}
          >
            <div className={`w-full h-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 ${filter.preview}`} />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
              <span className="text-xs font-semibold text-white">{filter.name}</span>
            </div>
            {selectedFilter === filter.id && (
              <motion.div
                layoutId="filterIndicator"
                className="absolute inset-0 border-2 border-cam-accent rounded-lg"
              />
            )}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
