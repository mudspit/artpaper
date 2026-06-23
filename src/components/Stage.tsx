"use client";

import { forwardRef } from "react";

interface StageProps {
  imageUrl: string | null;
  frames: string[] | null;
  currentFrame: number;
}

export const Stage = forwardRef<HTMLDivElement, StageProps>(function Stage({ imageUrl, frames, currentFrame }, ref) {
  const src = frames && frames.length > 0 ? frames[currentFrame] : imageUrl;

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fafafa",
        backgroundImage: "radial-gradient(circle, #e5e7eb 1px, transparent 1px)",
        backgroundSize: "20px 20px",
        overflow: "hidden",
      }}
    >
      <div
        ref={ref}
        style={{
          width: 280,
          height: 280,
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="Animation subject" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(135deg,#6366f1,#ec4899)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            Upload an image
          </div>
        )}
      </div>
    </div>
  );
});
