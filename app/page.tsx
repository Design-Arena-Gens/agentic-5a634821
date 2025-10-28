"use client";

import { useState, useRef, useEffect } from "react";
import CameraView from "@/components/CameraView";
import EditorView from "@/components/EditorView";
import SettingsView from "@/components/SettingsView";

export default function Home() {
  const [currentView, setCurrentView] = useState<"camera" | "editor" | "settings">("camera");
  const [capturedMedia, setCapturedMedia] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<"photo" | "video">("photo");

  const handleMediaCaptured = (mediaUrl: string, type: "photo" | "video") => {
    setCapturedMedia(mediaUrl);
    setMediaType(type);
    setCurrentView("editor");
  };

  const handleBackToCamera = () => {
    setCurrentView("camera");
    setCapturedMedia(null);
  };

  return (
    <main className="w-full h-full overflow-hidden">
      {currentView === "camera" && (
        <CameraView
          onMediaCaptured={handleMediaCaptured}
          onOpenSettings={() => setCurrentView("settings")}
        />
      )}
      {currentView === "editor" && capturedMedia && (
        <EditorView
          mediaUrl={capturedMedia}
          mediaType={mediaType}
          onBack={handleBackToCamera}
        />
      )}
      {currentView === "settings" && (
        <SettingsView onBack={() => setCurrentView("camera")} />
      )}
    </main>
  );
}
