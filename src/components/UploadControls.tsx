"use client";

import { useRef, useState } from "react";
import { extractFramesFromVideo } from "@/lib/frameExtractor";

export function UploadControls({
  onImageUpload,
  onFramesExtracted,
  onClearFrames,
  hasFrames,
}: {
  onImageUpload: (url: string) => void;
  onFramesExtracted: (frames: string[]) => void;
  onClearFrames: () => void;
  hasFrames: boolean;
}) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);

  function handleImageFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    onImageUpload(URL.createObjectURL(file));
    e.target.value = "";
  }

  async function handleVideoFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setProgress({ done: 0, total: 1 });
    try {
      const frames = await extractFramesFromVideo(file, {
        fps: 12,
        maxFrames: 120,
        onProgress: (done, total) => setProgress({ done, total }),
      });
      onFramesExtracted(frames);
    } finally {
      setProgress(null);
      e.target.value = "";
    }
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <input ref={imageInputRef} type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden onChange={handleImageFile} />
      <button
        onClick={() => imageInputRef.current?.click()}
        style={{ fontSize: 12, padding: "5px 10px", border: "1px solid #d1d5db", borderRadius: 6, background: "#fff", cursor: "pointer" }}
      >
        Upload image
      </button>

      <input ref={videoInputRef} type="file" accept="video/mp4,video/webm" hidden onChange={handleVideoFile} />
      <button
        onClick={() => videoInputRef.current?.click()}
        disabled={progress !== null}
        style={{ fontSize: 12, padding: "5px 10px", border: "1px solid #d1d5db", borderRadius: 6, background: "#fff", cursor: "pointer", opacity: progress ? 0.6 : 1 }}
      >
        {progress ? `Extracting ${progress.done}/${progress.total}...` : "Upload video → frames"}
      </button>

      {hasFrames && (
        <button
          onClick={onClearFrames}
          style={{ fontSize: 12, padding: "5px 10px", border: "1px solid #d1d5db", borderRadius: 6, background: "#fff", cursor: "pointer" }}
        >
          Clear frame sequence
        </button>
      )}
    </div>
  );
}
