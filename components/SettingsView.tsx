"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Moon,
  Sun,
  Volume2,
  Mic,
  Languages,
  Accessibility,
  Maximize2,
  Type,
} from "lucide-react";

interface SettingsViewProps {
  onBack: () => void;
}

export default function SettingsView({ onBack }: SettingsViewProps) {
  const [voiceCommands, setVoiceCommands] = useState(true);
  const [hapticFeedback, setHapticFeedback] = useState(true);
  const [highContrast, setHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState<"small" | "medium" | "large">("medium");
  const [autoStabilization, setAutoStabilization] = useState(true);
  const [audioMonitoring, setAudioMonitoring] = useState(true);

  const SettingItem = ({
    icon,
    title,
    description,
    action,
  }: {
    icon: React.ReactNode;
    title: string;
    description: string;
    action: React.ReactNode;
  }) => (
    <div className="flex items-center justify-between py-4 border-b border-cam-border">
      <div className="flex items-center gap-3 flex-1">
        <div className="text-cam-accent">{icon}</div>
        <div>
          <h3 className="text-sm font-semibold text-cam-text">{title}</h3>
          <p className="text-xs text-cam-text-dim mt-0.5">{description}</p>
        </div>
      </div>
      {action}
    </div>
  );

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: (value: boolean) => void }) => (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={() => onChange(!checked)}
      className={`relative w-12 h-6 rounded-full transition-colors ${
        checked ? "bg-cam-accent" : "bg-cam-border"
      }`}
      aria-label={checked ? "Enabled" : "Disabled"}
    >
      <motion.div
        animate={{ x: checked ? 24 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="absolute top-1 w-4 h-4 bg-white rounded-full"
      />
    </motion.button>
  );

  return (
    <div className="relative w-full h-full bg-cam-dark overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 flex items-center gap-4 p-4 bg-cam-gray/95 backdrop-blur-lg border-b border-cam-border z-10">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-cam-border flex items-center justify-center"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5 text-cam-text" />
        </motion.button>
        <h1 className="text-xl font-bold text-cam-text">Settings</h1>
      </div>

      <div className="p-4">
        {/* Accessibility Section */}
        <div className="mb-6">
          <h2 className="text-xs font-bold text-cam-text-dim uppercase tracking-wider mb-3">
            Accessibility
          </h2>
          <div className="bg-cam-gray rounded-xl p-4">
            <SettingItem
              icon={<Mic className="w-5 h-5" />}
              title="Voice Commands"
              description="Control camera with voice"
              action={<Toggle checked={voiceCommands} onChange={setVoiceCommands} />}
            />
            <SettingItem
              icon={<Type className="w-5 h-5" />}
              title="Font Size"
              description="Adjust text size"
              action={
                <select
                  value={fontSize}
                  onChange={(e) => setFontSize(e.target.value as "small" | "medium" | "large")}
                  className="bg-cam-border text-cam-text px-3 py-1.5 rounded-lg text-sm font-semibold border border-cam-border outline-none"
                >
                  <option value="small">Small</option>
                  <option value="medium">Medium</option>
                  <option value="large">Large</option>
                </select>
              }
            />
            <SettingItem
              icon={<Accessibility className="w-5 h-5" />}
              title="High Contrast"
              description="Increase visual contrast"
              action={<Toggle checked={highContrast} onChange={setHighContrast} />}
            />
          </div>
        </div>

        {/* Camera Section */}
        <div className="mb-6">
          <h2 className="text-xs font-bold text-cam-text-dim uppercase tracking-wider mb-3">
            Camera
          </h2>
          <div className="bg-cam-gray rounded-xl p-4">
            <SettingItem
              icon={<Volume2 className="w-5 h-5" />}
              title="Haptic Feedback"
              description="Vibration on capture"
              action={<Toggle checked={hapticFeedback} onChange={setHapticFeedback} />}
            />
            <SettingItem
              icon={<Maximize2 className="w-5 h-5" />}
              title="Auto Stabilization"
              description="Reduce camera shake"
              action={<Toggle checked={autoStabilization} onChange={setAutoStabilization} />}
            />
          </div>
        </div>

        {/* Video Section */}
        <div className="mb-6">
          <h2 className="text-xs font-bold text-cam-text-dim uppercase tracking-wider mb-3">
            Video
          </h2>
          <div className="bg-cam-gray rounded-xl p-4">
            <SettingItem
              icon={<Mic className="w-5 h-5" />}
              title="Audio Monitoring"
              description="Real-time audio levels"
              action={<Toggle checked={audioMonitoring} onChange={setAudioMonitoring} />}
            />
          </div>
        </div>

        {/* About Section */}
        <div className="mb-6">
          <h2 className="text-xs font-bold text-cam-text-dim uppercase tracking-wider mb-3">
            About
          </h2>
          <div className="bg-cam-gray rounded-xl p-4">
            <div className="py-3 border-b border-cam-border">
              <p className="text-sm font-semibold text-cam-text">ProCam AI</p>
              <p className="text-xs text-cam-text-dim mt-1">Version 1.0.0</p>
            </div>
            <div className="py-3">
              <p className="text-xs text-cam-text-dim leading-relaxed">
                Professional camera app with AI-powered features for photography and videography.
                Designed for mobile devices with advanced composition guides and cinematic editing.
              </p>
            </div>
          </div>
        </div>

        {/* Button Layout Customization */}
        <div className="mb-6">
          <h2 className="text-xs font-bold text-cam-text-dim uppercase tracking-wider mb-3">
            Interface
          </h2>
          <div className="bg-cam-gray rounded-xl p-4">
            <div className="py-3">
              <p className="text-sm font-semibold text-cam-text mb-2">Button Layout</p>
              <div className="grid grid-cols-2 gap-2">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="bg-cam-accent/20 border border-cam-accent text-cam-accent py-2 rounded-lg text-xs font-semibold"
                >
                  Default
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="bg-cam-border border border-cam-border text-cam-text py-2 rounded-lg text-xs font-semibold"
                >
                  Left-handed
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
