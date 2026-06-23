export interface ExtractOptions {
  fps: number;
  maxFrames: number;
  onProgress?: (done: number, total: number) => void;
}

export async function extractFramesFromVideo(file: File, options: ExtractOptions): Promise<string[]> {
  const { fps, maxFrames, onProgress } = options;
  const url = URL.createObjectURL(file);
  const video = document.createElement("video");
  video.src = url;
  video.muted = true;
  video.playsInline = true;

  await new Promise<void>((resolve, reject) => {
    video.onloadedmetadata = () => resolve();
    video.onerror = () => reject(new Error("Failed to load video"));
  });

  const duration = video.duration;
  const totalByFps = Math.floor(duration * fps);
  const total = Math.max(1, Math.min(totalByFps, maxFrames));
  const interval = duration / total;

  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");

  const frames: string[] = [];

  for (let i = 0; i < total; i++) {
    const t = Math.min(i * interval, duration - 0.001);
    await new Promise<void>((resolve) => {
      const onSeeked = () => {
        video.removeEventListener("seeked", onSeeked);
        resolve();
      };
      video.addEventListener("seeked", onSeeked);
      video.currentTime = t;
    });
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    frames.push(canvas.toDataURL("image/webp", 0.85));
    onProgress?.(i + 1, total);
  }

  URL.revokeObjectURL(url);
  return frames;
}
