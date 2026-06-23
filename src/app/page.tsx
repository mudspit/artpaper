"use client";

import { useState } from "react";
import { SingleElementStudio } from "@/components/SingleElementStudio";
import { ParallaxSceneStudio } from "@/components/ParallaxSceneStudio";

type Mode = "single" | "scene";

export default function Home() {
  const [mode, setMode] = useState<Mode>("single");

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ height: 52, borderBottom: "1px solid #e5e7eb", display: "flex", alignItems: "center", gap: 12, padding: "0 14px" }}>
        <strong style={{ fontSize: 14, fontStyle: "italic" }}>art paper</strong>
        <div style={{ display: "flex", gap: 4, marginLeft: 16 }}>
          <button
            onClick={() => setMode("single")}
            style={{
              fontSize: 12,
              padding: "6px 12px",
              borderRadius: 6,
              border: "1px solid " + (mode === "single" ? "#3b82f6" : "#d1d5db"),
              background: mode === "single" ? "#3b82f6" : "#fff",
              color: mode === "single" ? "#fff" : "#374151",
              cursor: "pointer",
            }}
          >
            Single element (100 templates)
          </button>
          <button
            onClick={() => setMode("scene")}
            style={{
              fontSize: 12,
              padding: "6px 12px",
              borderRadius: 6,
              border: "1px solid " + (mode === "scene" ? "#3b82f6" : "#d1d5db"),
              background: mode === "scene" ? "#3b82f6" : "#fff",
              color: mode === "scene" ? "#fff" : "#374151",
              cursor: "pointer",
            }}
          >
            Parallax scenes (multi-layer)
          </button>
        </div>
      </div>

      {mode === "single" ? <SingleElementStudio /> : <ParallaxSceneStudio />}
    </div>
  );
}
