"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import type { Layer } from "@/lib/layerTypes";

gsap.registerPlugin(ScrollTrigger, Draggable);

const HOVER_MAX_OFFSET = 40;
const SCROLL_RANGE = 120;

export function LayerStage({ layers, selectedId, onSelect }: { layers: Layer[]; selectedId: string | null; onSelect: (id: string) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const quickToRefs = useRef<Record<string, { x: gsap.QuickToFunc; y: gsap.QuickToFunc }>>({});

  // hover-parallax: pointer move over the stage moves layers by depth
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    quickToRefs.current = {};
    layers.forEach((layer) => {
      const el = layerRefs.current[layer.id];
      if (!el) return;
      quickToRefs.current[layer.id] = {
        x: gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" }),
      };
    });

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      layers.forEach((layer) => {
        if (layer.interaction !== "hover-parallax") return;
        const q = quickToRefs.current[layer.id];
        if (!q) return;
        q.x(nx * HOVER_MAX_OFFSET * layer.depth * 2 + layer.offsetX);
        q.y(ny * HOVER_MAX_OFFSET * layer.depth * 2 + layer.offsetY);
      });
    };

    const onPointerLeave = () => {
      layers.forEach((layer) => {
        if (layer.interaction !== "hover-parallax") return;
        const q = quickToRefs.current[layer.id];
        if (!q) return;
        q.x(layer.offsetX);
        q.y(layer.offsetY);
      });
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);
    return () => {
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [layers]);

  // scroll-parallax: ScrollTrigger scrub against the inner tall scroller
  useEffect(() => {
    const scroller = scrollerRef.current;
    const content = contentRef.current;
    if (!scroller || !content) return;

    const triggers: ScrollTrigger[] = [];
    layers.forEach((layer) => {
      const el = layerRefs.current[layer.id];
      if (!el || layer.interaction !== "scroll-parallax") return;
      gsap.set(el, { x: layer.offsetX, y: layer.offsetY });
      const tween = gsap.to(el, {
        y: layer.offsetY + layer.depth * SCROLL_RANGE,
        ease: "none",
        scrollTrigger: {
          trigger: content,
          scroller,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    });

    ScrollTrigger.refresh();

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [layers]);

  // drag: Draggable within stage bounds
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const instances: Draggable[] = [];
    layers.forEach((layer) => {
      const el = layerRefs.current[layer.id];
      if (!el || layer.interaction !== "drag") return;
      gsap.set(el, { x: layer.offsetX, y: layer.offsetY });
      const [d] = Draggable.create(el, { bounds: container, type: "x,y" });
      instances.push(d);
    });
    return () => instances.forEach((d) => d.kill());
  }, [layers]);

  function handleClick(layer: Layer) {
    onSelect(layer.id);
    if (layer.interaction !== "click-pulse") return;
    const el = layerRefs.current[layer.id];
    if (!el) return;
    gsap.fromTo(el, { scale: 1 }, { scale: 1.18, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 1 });
  }

  const hasScrollLayers = layers.some((l) => l.interaction === "scroll-parallax");

  return (
    <div
      ref={containerRef}
      style={{
        flex: 1,
        position: "relative",
        background: "#fafafa",
        backgroundImage: "radial-gradient(circle, #e5e7eb 1px, transparent 1px)",
        backgroundSize: "20px 20px",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        ref={scrollerRef}
        style={{
          position: "relative",
          width: 420,
          height: 420,
          overflowY: hasScrollLayers ? "auto" : "hidden",
          borderRadius: 12,
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
          background: "#fff",
        }}
      >
        <div ref={contentRef} style={{ position: "relative", width: "100%", height: hasScrollLayers ? 1200 : "100%" }}>
          {layers
            .slice()
            .sort((a, b) => a.zIndex - b.zIndex)
            .map((layer) => (
              <div
                key={layer.id}
                ref={(el) => {
                  layerRefs.current[layer.id] = el;
                }}
                onClick={() => handleClick(layer)}
                style={{
                  position: "absolute",
                  left: `calc(50% - ${layer.width / 2}px + ${layer.interaction === "scroll-parallax" || layer.interaction === "drag" ? 0 : layer.offsetX}px)`,
                  top: layer.interaction === "scroll-parallax" ? 60 : `calc(50% - ${layer.height / 2}px + ${layer.interaction === "drag" ? 0 : layer.offsetY}px)`,
                  width: layer.width,
                  height: layer.height,
                  zIndex: layer.zIndex,
                  borderRadius: 10,
                  outline: selectedId === layer.id ? "2px solid #3b82f6" : "1px solid rgba(0,0,0,0.06)",
                  cursor: layer.interaction === "drag" ? "grab" : "pointer",
                  overflow: "hidden",
                  background: layer.imageUrl ? "#fff" : "linear-gradient(135deg,#6366f1,#ec4899)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: 12,
                  fontWeight: 600,
                  userSelect: "none",
                }}
              >
                {layer.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={layer.imageUrl} alt={layer.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  layer.name
                )}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
