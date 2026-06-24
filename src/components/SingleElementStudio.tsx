"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { Stage } from "@/components/Stage";
import { TemplateGallery } from "@/components/TemplateGallery";
import { ParamsPanel } from "@/components/ParamsPanel";
import { UploadControls } from "@/components/UploadControls";
import { ExportButtons } from "@/components/ExportButtons";
import { TEMPLATES, getTemplate, type AnimParams } from "@/lib/templates";
import { playAnimation } from "@/lib/playAnimation";
import { buildSingleElementExport } from "@/lib/exportCode";

export function SingleElementStudio() {
  const [selectedId, setSelectedId] = useState(TEMPLATES[0].id);
  const [params, setParams] = useState<AnimParams>(TEMPLATES[0].defaultParams);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [frames, setFrames] = useState<string[] | null>(null);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [flipbookFps, setFlipbookFps] = useState(12);
  const stageRef = useRef<HTMLDivElement>(null);

  function handleSelectTemplate(id: string) {
    const t = getTemplate(id);
    if (!t) return;
    setSelectedId(id);
    setParams(t.defaultParams);
    setTimeout(() => stageRef.current && playAnimation(stageRef.current, t.defaultParams), 0);
  }

  function handleParamsChange(patch: Partial<AnimParams>) {
    setParams((prev) => ({ ...prev, ...patch }));
  }

  function handleReplay() {
    if (stageRef.current) playAnimation(stageRef.current, params);
  }

  function playFlipbook() {
    if (!frames || frames.length === 0) return;
    const obj = { frame: 0 };
    gsap.killTweensOf(obj);
    gsap.to(obj, {
      frame: frames.length - 1,
      duration: frames.length / flipbookFps,
      ease: `steps(${frames.length - 1})`,
      onUpdate: () => setCurrentFrame(Math.round(obj.frame)),
    });
  }

  const selectedTemplate = getTemplate(selectedId)!;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
      <div style={{ height: 44, borderBottom: "1px solid #e5e7eb", display: "flex", alignItems: "center", gap: 12, padding: "0 14px" }}>
        <UploadControls
          onImageUpload={(url) => {
            setFrames(null);
            setImageUrl(url);
          }}
          onFramesExtracted={(extracted) => {
            setFrames(extracted);
            setCurrentFrame(0);
          }}
          onClearFrames={() => {
            setFrames(null);
            setCurrentFrame(0);
          }}
          hasFrames={!!frames}
        />
        {frames && frames.length > 0 && (
          <>
            <label style={{ fontSize: 12, display: "flex", alignItems: "center", gap: 4 }}>
              FPS
              <input
                type="number"
                value={flipbookFps}
                onChange={(e) => setFlipbookFps(Number(e.target.value))}
                style={{ width: 50, border: "1px solid #d1d5db", borderRadius: 6, padding: "3px 6px", fontSize: 12 }}
              />
            </label>
            <button
              onClick={playFlipbook}
              style={{ fontSize: 12, padding: "5px 10px", border: "1px solid #d1d5db", borderRadius: 6, background: "#fff", cursor: "pointer" }}
            >
              ▶ Play {frames.length} frames
            </button>
          </>
        )}
        <div style={{ flex: 1 }} />
        <ExportButtons name={selectedTemplate.id} getFiles={() => buildSingleElementExport(selectedTemplate, params, imageUrl)} />
      </div>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <TemplateGallery selectedId={selectedId} onSelect={handleSelectTemplate} />
        <Stage ref={stageRef} imageUrl={imageUrl} frames={frames} currentFrame={currentFrame} />
        <ParamsPanel templateName={selectedTemplate.name} params={params} onChange={handleParamsChange} onReplay={handleReplay} />
      </div>
    </div>
  );
}
