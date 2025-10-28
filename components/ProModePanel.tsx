"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { X, Sparkles } from "lucide-react";

interface ProModePanelProps {
  scene: "landscape" | "portrait" | "macro";
  onClose: () => void;
}

export default function ProModePanel({ scene, onClose }: ProModePanelProps) {
  const sceneSettings = {
    landscape: {
      iso: 100,
      aperture: "f/8",
      shutter: "1/250",
      wb: "5500K",
      description: "Wide depth of field for sharp landscapes",
    },
    portrait: {
      iso: 200,
      aperture: "f/2.8",
      shutter: "1/160",
      wb: "5200K",
      description: "Shallow depth for subject isolation",
    },
    macro: {
      iso: 400,
      aperture: "f/11",
      shutter: "1/200",
      wb: "6000K",
      description: "Deep focus for close-up details",
    },
  };

  const settings = sceneSettings[scene];
  const [iso, setIso] = useState(settings.iso);
  const [aperture, setAperture] = useState(settings.aperture);
  const [shutter, setShutter] = useState(settings.shutter);
  const [wb, setWb] = useState(settings.wb);

  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 30, stiffness: 300 }}
      className="absolute bottom-0 left-0 right-0 bg-cam-gray/95 backdrop-blur-lg rounded-t-3xl border-t border-cam-border p-6 z-20"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-cam-accent" />
          <h2 className="text-lg font-bold text-cam-text">Pro Mode</h2>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-cam-border flex items-center justify-center"
          aria-label="Close Pro Mode"
        >
          <X className="w-4 h-4 text-cam-text" />
        </motion.button>
      </div>

      <div className="bg-cam-accent/10 border border-cam-accent/30 rounded-lg p-3 mb-4">
        <p className="text-xs text-cam-text-dim">{settings.description}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* ISO Control */}
        <div>
          <label className="text-xs text-cam-text-dim mb-2 block">ISO</label>
          <div className="bg-cam-dark rounded-lg p-3 border border-cam-border">
            <input
              type="range"
              min="100"
              max="3200"
              step="100"
              value={iso}
              onChange={(e) => setIso(Number(e.target.value))}
              className="w-full accent-cam-accent"
            />
            <div className="text-center text-sm font-semibold text-cam-text mt-2">{iso}</div>
          </div>
        </div>

        {/* Aperture Control */}
        <div>
          <label className="text-xs text-cam-text-dim mb-2 block">Aperture</label>
          <div className="bg-cam-dark rounded-lg p-3 border border-cam-border">
            <select
              value={aperture}
              onChange={(e) => setAperture(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-cam-text border-none outline-none"
            >
              <option value="f/1.8">f/1.8</option>
              <option value="f/2.8">f/2.8</option>
              <option value="f/4">f/4</option>
              <option value="f/5.6">f/5.6</option>
              <option value="f/8">f/8</option>
              <option value="f/11">f/11</option>
              <option value="f/16">f/16</option>
            </select>
          </div>
        </div>

        {/* Shutter Speed Control */}
        <div>
          <label className="text-xs text-cam-text-dim mb-2 block">Shutter Speed</label>
          <div className="bg-cam-dark rounded-lg p-3 border border-cam-border">
            <select
              value={shutter}
              onChange={(e) => setShutter(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-cam-text border-none outline-none"
            >
              <option value="1/4000">1/4000</option>
              <option value="1/2000">1/2000</option>
              <option value="1/1000">1/1000</option>
              <option value="1/500">1/500</option>
              <option value="1/250">1/250</option>
              <option value="1/160">1/160</option>
              <option value="1/125">1/125</option>
              <option value="1/60">1/60</option>
              <option value="1/30">1/30</option>
            </select>
          </div>
        </div>

        {/* White Balance Control */}
        <div>
          <label className="text-xs text-cam-text-dim mb-2 block">White Balance</label>
          <div className="bg-cam-dark rounded-lg p-3 border border-cam-border">
            <select
              value={wb}
              onChange={(e) => setWb(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-cam-text border-none outline-none"
            >
              <option value="2800K">2800K (Tungsten)</option>
              <option value="4000K">4000K (Fluorescent)</option>
              <option value="5200K">5200K (Daylight)</option>
              <option value="5500K">5500K (Flash)</option>
              <option value="6000K">6000K (Cloudy)</option>
              <option value="7000K">7000K (Shade)</option>
            </select>
          </div>
        </div>
      </div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          setIso(settings.iso);
          setAperture(settings.aperture);
          setShutter(settings.shutter);
          setWb(settings.wb);
        }}
        className="w-full mt-4 bg-cam-accent text-white py-3 rounded-lg font-semibold text-sm"
      >
        Reset to AI Suggestions
      </motion.button>
    </motion.div>
  );
}
