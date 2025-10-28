"use client";

import { motion } from "framer-motion";
import { X, Sun, Contrast, Droplets } from "lucide-react";

interface ColorGradingPanelProps {
  brightness: number;
  contrast: number;
  saturation: number;
  onBrightnessChange: (value: number) => void;
  onContrastChange: (value: number) => void;
  onSaturationChange: (value: number) => void;
  onClose: () => void;
}

export default function ColorGradingPanel({
  brightness,
  contrast,
  saturation,
  onBrightnessChange,
  onContrastChange,
  onSaturationChange,
  onClose,
}: ColorGradingPanelProps) {
  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 30, stiffness: 300 }}
      className="absolute bottom-0 left-0 right-0 bg-cam-gray/95 backdrop-blur-lg rounded-t-3xl border-t border-cam-border p-6 z-30"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-cam-text">Color Grading</h2>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-cam-border flex items-center justify-center"
          aria-label="Close"
        >
          <X className="w-4 h-4 text-cam-text" />
        </motion.button>
      </div>

      <div className="space-y-6">
        {/* Brightness */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Sun className="w-4 h-4 text-cam-accent" />
              <label className="text-sm font-semibold text-cam-text">Brightness</label>
            </div>
            <span className="text-sm font-semibold text-cam-text-dim">{brightness}%</span>
          </div>
          <input
            type="range"
            min="50"
            max="150"
            value={brightness}
            onChange={(e) => onBrightnessChange(Number(e.target.value))}
            className="w-full accent-cam-accent"
          />
        </div>

        {/* Contrast */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Contrast className="w-4 h-4 text-cam-accent" />
              <label className="text-sm font-semibold text-cam-text">Contrast</label>
            </div>
            <span className="text-sm font-semibold text-cam-text-dim">{contrast}%</span>
          </div>
          <input
            type="range"
            min="50"
            max="150"
            value={contrast}
            onChange={(e) => onContrastChange(Number(e.target.value))}
            className="w-full accent-cam-accent"
          />
        </div>

        {/* Saturation */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-cam-accent" />
              <label className="text-sm font-semibold text-cam-text">Saturation</label>
            </div>
            <span className="text-sm font-semibold text-cam-text-dim">{saturation}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="200"
            value={saturation}
            onChange={(e) => onSaturationChange(Number(e.target.value))}
            className="w-full accent-cam-accent"
          />
        </div>
      </div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          onBrightnessChange(100);
          onContrastChange(100);
          onSaturationChange(100);
        }}
        className="w-full mt-6 bg-cam-border text-cam-text py-3 rounded-lg font-semibold text-sm"
      >
        Reset to Default
      </motion.button>
    </motion.div>
  );
}
