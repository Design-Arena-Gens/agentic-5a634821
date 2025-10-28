"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Download,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sliders,
  Palette,
  Crop,
  Film,
  Maximize,
} from "lucide-react";
import FilterPanel from "./FilterPanel";
import ColorGradingPanel from "./ColorGradingPanel";

interface EditorViewProps {
  mediaUrl: string;
  mediaType: "photo" | "video";
  onBack: () => void;
}

export default function EditorView({ mediaUrl, mediaType, onBack }: EditorViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [showColorPanel, setShowColorPanel] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string>("none");
  const [aspectRatio, setAspectRatio] = useState<"16:9" | "2.39:1" | "4:3">("16:9");
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);

  useEffect(() => {
    if (mediaType === "video" && videoRef.current) {
      const video = videoRef.current;
      video.addEventListener("loadedmetadata", () => {
        setDuration(video.duration);
      });
      video.addEventListener("timeupdate", () => {
        setCurrentTime(video.currentTime);
      });
    }
  }, [mediaType]);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = mediaUrl;
    link.download = `procam-${mediaType}-${Date.now()}.${mediaType === "photo" ? "jpg" : "webm"}`;
    link.click();
  };

  const filterStyle = {
    filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`,
  };

  const getFilterClass = () => {
    switch (selectedFilter) {
      case "vintage":
        return "sepia-[0.3] contrast-110";
      case "dramatic":
        return "contrast-125 saturate-110";
      case "cool":
        return "hue-rotate-15 saturate-90";
      case "warm":
        return "hue-rotate-[-15deg] saturate-110";
      case "bw":
        return "grayscale";
      default:
        return "";
    }
  };

  return (
    <div className="relative w-full h-full bg-cam-dark overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-cam-gray/95 backdrop-blur-lg border-b border-cam-border z-10">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-cam-border flex items-center justify-center"
          aria-label="Back to camera"
        >
          <ArrowLeft className="w-5 h-5 text-cam-text" />
        </motion.button>

        <h1 className="text-lg font-bold text-cam-text">Edit</h1>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleDownload}
          className="w-10 h-10 rounded-full bg-cam-accent flex items-center justify-center"
          aria-label="Download"
        >
          <Download className="w-5 h-5 text-white" />
        </motion.button>
      </div>

      {/* Media Preview */}
      <div className="flex-1 flex items-center justify-center bg-black overflow-hidden">
        {mediaType === "photo" ? (
          <img
            src={mediaUrl}
            alt="Captured"
            className={`max-w-full max-h-full object-contain ${getFilterClass()}`}
            style={{
              ...filterStyle,
              aspectRatio: aspectRatio === "2.39:1" ? "2.39/1" : aspectRatio === "4:3" ? "4/3" : "16/9",
            }}
          />
        ) : (
          <video
            ref={videoRef}
            src={mediaUrl}
            className={`max-w-full max-h-full object-contain ${getFilterClass()}`}
            style={{
              ...filterStyle,
              aspectRatio: aspectRatio === "2.39:1" ? "2.39/1" : aspectRatio === "4:3" ? "4/3" : "16/9",
            }}
            loop
          />
        )}
      </div>

      {/* Video Controls */}
      {mediaType === "video" && (
        <div className="p-4 bg-cam-gray/95 backdrop-blur-lg border-t border-cam-border">
          <div className="flex items-center gap-3 mb-3">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={togglePlayPause}
              className="w-10 h-10 rounded-full bg-cam-accent flex items-center justify-center"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="w-5 h-5 text-white" fill="currentColor" /> : <Play className="w-5 h-5 text-white" fill="currentColor" />}
            </motion.button>

            <div className="flex-1 flex items-center gap-2">
              <span className="text-xs text-cam-text-dim font-medium">{formatTime(currentTime)}</span>
              <input
                type="range"
                min="0"
                max={duration}
                value={currentTime}
                onChange={handleSeek}
                className="flex-1 accent-cam-accent"
              />
              <span className="text-xs text-cam-text-dim font-medium">{formatTime(duration)}</span>
            </div>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleMute}
              className="w-10 h-10 rounded-full bg-cam-border flex items-center justify-center"
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX className="w-5 h-5 text-cam-text" /> : <Volume2 className="w-5 h-5 text-cam-text" />}
            </motion.button>
          </div>
        </div>
      )}

      {/* Editor Tools */}
      <div className="p-4 bg-cam-gray/95 backdrop-blur-lg border-t border-cam-border">
        <div className="flex items-center justify-around gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              setShowFilterPanel(true);
              setShowColorPanel(false);
            }}
            className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-lg ${
              showFilterPanel ? "bg-cam-accent" : "bg-cam-border"
            }`}
            aria-label="Filters"
          >
            <Palette className="w-5 h-5" />
            <span className="text-xs font-semibold">Filters</span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              setShowColorPanel(true);
              setShowFilterPanel(false);
            }}
            className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-lg ${
              showColorPanel ? "bg-cam-accent" : "bg-cam-border"
            }`}
            aria-label="Color Grading"
          >
            <Sliders className="w-5 h-5" />
            <span className="text-xs font-semibold">Adjust</span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              const ratios: Array<"16:9" | "2.39:1" | "4:3"> = ["16:9", "2.39:1", "4:3"];
              const currentIndex = ratios.indexOf(aspectRatio);
              setAspectRatio(ratios[(currentIndex + 1) % ratios.length]);
            }}
            className="flex-1 flex flex-col items-center gap-1 py-3 rounded-lg bg-cam-border"
            aria-label="Aspect Ratio"
          >
            <Maximize className="w-5 h-5" />
            <span className="text-xs font-semibold">{aspectRatio}</span>
          </motion.button>

          {mediaType === "video" && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="flex-1 flex flex-col items-center gap-1 py-3 rounded-lg bg-cam-border"
              aria-label="Cinematic"
            >
              <Film className="w-5 h-5" />
              <span className="text-xs font-semibold">Cinematic</span>
            </motion.button>
          )}
        </div>
      </div>

      {/* Filter Panel */}
      <AnimatePresence>
        {showFilterPanel && (
          <FilterPanel
            selectedFilter={selectedFilter}
            onSelectFilter={setSelectedFilter}
            onClose={() => setShowFilterPanel(false)}
          />
        )}
      </AnimatePresence>

      {/* Color Grading Panel */}
      <AnimatePresence>
        {showColorPanel && (
          <ColorGradingPanel
            brightness={brightness}
            contrast={contrast}
            saturation={saturation}
            onBrightnessChange={setBrightness}
            onContrastChange={setContrast}
            onSaturationChange={setSaturation}
            onClose={() => setShowColorPanel(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
