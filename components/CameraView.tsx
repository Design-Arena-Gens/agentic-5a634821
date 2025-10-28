"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  Video,
  Circle,
  Square,
  Settings,
  Zap,
  ZapOff,
  Grid3x3,
  Maximize,
  Mic,
  MicOff,
  Sun,
  Moon,
} from "lucide-react";
import CompositionGuide from "./CompositionGuide";
import ProModePanel from "./ProModePanel";
import SceneIndicator from "./SceneIndicator";

interface CameraViewProps {
  onMediaCaptured: (mediaUrl: string, type: "photo" | "video") => void;
  onOpenSettings: () => void;
}

export default function CameraView({ onMediaCaptured, onOpenSettings }: CameraViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [mode, setMode] = useState<"photo" | "video">("photo");
  const [isRecording, setIsRecording] = useState(false);
  const [flash, setFlash] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [gridType, setGridType] = useState<"thirds" | "golden">("thirds");
  const [proMode, setProMode] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<"16:9" | "2.39:1" | "4:3">("16:9");
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [detectedScene, setDetectedScene] = useState<"landscape" | "portrait" | "macro">("landscape");
  const [recordingTime, setRecordingTime] = useState(0);
  const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    initCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    };
  }, []);

  const initCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: 1920, height: 1080 },
        audio: true,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }

      // Simulate scene detection
      setTimeout(() => {
        const scenes: Array<"landscape" | "portrait" | "macro"> = ["landscape", "portrait", "macro"];
        setDetectedScene(scenes[Math.floor(Math.random() * scenes.length)]);
      }, 1000);
    } catch (error) {
      console.error("Camera access denied:", error);
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;

    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0);
      const imageUrl = canvas.toDataURL("image/jpeg", 0.95);
      onMediaCaptured(imageUrl, "photo");

      // Haptic feedback
      if ("vibrate" in navigator) {
        navigator.vibrate(50);
      }
    }
  };

  const startRecording = () => {
    if (!stream) return;

    const options = { mimeType: "video/webm;codecs=vp8,opus" };
    try {
      const mediaRecorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "video/webm" });
        const videoUrl = URL.createObjectURL(blob);
        onMediaCaptured(videoUrl, "video");
        setRecordingTime(0);
        if (recordingIntervalRef.current) {
          clearInterval(recordingIntervalRef.current);
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);

      // Haptic feedback
      if ("vibrate" in navigator) {
        navigator.vibrate([50, 100, 50]);
      }
    } catch (error) {
      console.error("Recording error:", error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    }
  };

  const handleCapture = () => {
    if (mode === "photo") {
      capturePhoto();
    } else {
      if (isRecording) {
        stopRecording();
      } else {
        startRecording();
      }
    }
  };

  const toggleGrid = () => {
    if (!showGrid) {
      setShowGrid(true);
      setGridType("thirds");
    } else if (gridType === "thirds") {
      setGridType("golden");
    } else {
      setShowGrid(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="relative w-full h-full bg-cam-dark overflow-hidden">
      {/* Video Preview */}
      <div className="absolute inset-0 flex items-center justify-center bg-black">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
          style={{
            aspectRatio: aspectRatio === "2.39:1" ? "2.39/1" : aspectRatio === "4:3" ? "4/3" : "16/9",
          }}
        />

        {/* Composition Guide Overlay */}
        {showGrid && <CompositionGuide type={gridType} />}

        {/* Scene Detection Indicator */}
        <SceneIndicator scene={detectedScene} />

        {/* Recording Indicator */}
        <AnimatePresence>
          {isRecording && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-4 left-1/2 -translate-x-1/2 bg-cam-accent/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2"
            >
              <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
              <span className="text-white font-semibold text-sm">{formatTime(recordingTime)}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Top Controls */}
      <div className="absolute top-0 left-0 right-0 p-4 flex items-start justify-between z-10">
        <div className="flex flex-col gap-3">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setFlash(!flash)}
            className="w-12 h-12 rounded-full bg-cam-gray/80 backdrop-blur-sm flex items-center justify-center border border-cam-border"
            aria-label={flash ? "Disable flash" : "Enable flash"}
          >
            {flash ? <Zap className="w-5 h-5 text-yellow-400" /> : <ZapOff className="w-5 h-5 text-cam-text-dim" />}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleGrid}
            className="w-12 h-12 rounded-full bg-cam-gray/80 backdrop-blur-sm flex items-center justify-center border border-cam-border"
            aria-label="Toggle composition guide"
          >
            <Grid3x3 className={`w-5 h-5 ${showGrid ? "text-cam-accent" : "text-cam-text-dim"}`} />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              const ratios: Array<"16:9" | "2.39:1" | "4:3"> = ["16:9", "2.39:1", "4:3"];
              const currentIndex = ratios.indexOf(aspectRatio);
              setAspectRatio(ratios[(currentIndex + 1) % ratios.length]);
            }}
            className="w-12 h-12 rounded-full bg-cam-gray/80 backdrop-blur-sm flex items-center justify-center border border-cam-border"
            aria-label="Change aspect ratio"
          >
            <Maximize className="w-5 h-5 text-cam-text" />
          </motion.button>
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onOpenSettings}
          className="w-12 h-12 rounded-full bg-cam-gray/80 backdrop-blur-sm flex items-center justify-center border border-cam-border"
          aria-label="Open settings"
        >
          <Settings className="w-5 h-5 text-cam-text" />
        </motion.button>
      </div>

      {/* Pro Mode Panel */}
      <AnimatePresence>
        {proMode && (
          <ProModePanel scene={detectedScene} onClose={() => setProMode(false)} />
        )}
      </AnimatePresence>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
        {/* Mode Toggle */}
        <div className="flex justify-center mb-6">
          <div className="bg-cam-gray/80 backdrop-blur-sm rounded-full p-1 flex gap-1 border border-cam-border">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setMode("photo")}
              className={`px-6 py-2 rounded-full flex items-center gap-2 transition-colors ${
                mode === "photo" ? "bg-cam-accent text-white" : "text-cam-text-dim"
              }`}
              aria-label="Photo mode"
            >
              <Camera className="w-4 h-4" />
              <span className="text-sm font-semibold">Photo</span>
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setMode("video")}
              className={`px-6 py-2 rounded-full flex items-center gap-2 transition-colors ${
                mode === "video" ? "bg-cam-accent text-white" : "text-cam-text-dim"
              }`}
              aria-label="Video mode"
            >
              <Video className="w-4 h-4" />
              <span className="text-sm font-semibold">Video</span>
            </motion.button>
          </div>
        </div>

        {/* Capture Controls */}
        <div className="flex items-center justify-between">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setProMode(!proMode)}
            className={`px-6 py-3 rounded-full backdrop-blur-sm flex items-center gap-2 border ${
              proMode
                ? "bg-cam-accent/90 border-cam-accent text-white"
                : "bg-cam-gray/80 border-cam-border text-cam-text"
            }`}
            aria-label="Toggle Pro Mode"
          >
            <span className="text-sm font-semibold">PRO</span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleCapture}
            className={`w-20 h-20 rounded-full flex items-center justify-center ${
              isRecording ? "bg-cam-accent" : "bg-white"
            } border-4 border-cam-gray shadow-lg`}
            aria-label={mode === "photo" ? "Capture photo" : isRecording ? "Stop recording" : "Start recording"}
          >
            {mode === "photo" ? (
              <Circle className="w-8 h-8 text-cam-dark" fill="currentColor" />
            ) : isRecording ? (
              <Square className="w-6 h-6 text-white" fill="currentColor" />
            ) : (
              <Circle className="w-8 h-8 text-cam-accent" fill="currentColor" />
            )}
          </motion.button>

          {mode === "video" && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setAudioEnabled(!audioEnabled)}
              className="w-14 h-14 rounded-full bg-cam-gray/80 backdrop-blur-sm flex items-center justify-center border border-cam-border"
              aria-label={audioEnabled ? "Mute audio" : "Unmute audio"}
            >
              {audioEnabled ? (
                <Mic className="w-5 h-5 text-cam-text" />
              ) : (
                <MicOff className="w-5 h-5 text-cam-accent" />
              )}
            </motion.button>
          )}

          {mode === "photo" && (
            <div className="w-14 h-14" />
          )}
        </div>

        {/* Aspect Ratio Indicator */}
        <div className="flex justify-center mt-4">
          <div className="bg-cam-gray/60 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-xs text-cam-text-dim font-medium">{aspectRatio}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
