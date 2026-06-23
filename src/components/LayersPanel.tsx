"use client";

import { useRef } from "react";
import type { InteractionMode, Layer } from "@/lib/layerTypes";

const INTERACTIONS: { value: InteractionMode; label: string }[] = [
  { value: "none", label: "None (static)" },
  { value: "hover-parallax", label: "Hover parallax" },
  { value: "scroll-parallax", label: "Scroll parallax" },
  { value: "click-pulse", label: "Click pulse" },
  { value: "drag", label: "Drag" },
];

const inputStyle: React.CSSProperties = { border: "1px solid #d1d5db", borderRadius: 6, padding: "4px 6px", fontSize: 12, width: "100%", boxSizing: "border-box" };

function LayerRow({
  layer,
  isSelected,
  onSelect,
  onUpdate,
  onRemove,
}: {
  layer: Layer;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (patch: Partial<Layer>) => void;
  onRemove: () => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <div
      onClick={onSelect}
      style={{
        border: "1px solid " + (isSelected ? "#3b82f6" : "#e5e7eb"),
        background: isSelected ? "#eff6ff" : "#fff",
        borderRadius: 8,
        padding: 10,
        marginBottom: 8,
        display: "flex",
        flexDirection: "column",
        gap: 6,
        cursor: "pointer",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <input
          value={layer.name}
          onChange={(e) => onUpdate({ name: e.target.value })}
          onClick={(e) => e.stopPropagation()}
          style={{ ...inputStyle, flex: 1, fontWeight: 600 }}
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          style={{ border: "none", background: "none", cursor: "pointer", color: "#ef4444", fontSize: 12 }}
        >
          ✕
        </button>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onUpdate({ imageUrl: URL.createObjectURL(file) });
          e.target.value = "";
        }}
      />
      <button
        onClick={(e) => {
          e.stopPropagation();
          fileRef.current?.click();
        }}
        style={{ fontSize: 11, padding: "4px 8px", border: "1px solid #d1d5db", borderRadius: 6, background: "#fff", cursor: "pointer" }}
      >
        {layer.imageUrl ? "Replace image" : "Upload image"}
      </button>

      <label style={{ fontSize: 11, color: "#374151", display: "flex", flexDirection: "column", gap: 2 }}>
        Depth ({layer.depth.toFixed(2)}) — negative = background, positive = foreground
        <input
          type="range"
          min={-1}
          max={1}
          step={0.05}
          value={layer.depth}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => onUpdate({ depth: Number(e.target.value) })}
        />
      </label>

      <label style={{ fontSize: 11, color: "#374151", display: "flex", flexDirection: "column", gap: 2 }}>
        Interaction
        <select
          value={layer.interaction}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => onUpdate({ interaction: e.target.value as InteractionMode })}
          style={inputStyle}
        >
          {INTERACTIONS.map((i) => (
            <option key={i.value} value={i.value}>
              {i.label}
            </option>
          ))}
        </select>
      </label>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
        <label style={{ fontSize: 11, color: "#374151" }}>
          Width
          <input type="number" style={inputStyle} value={layer.width} onClick={(e) => e.stopPropagation()} onChange={(e) => onUpdate({ width: Number(e.target.value) })} />
        </label>
        <label style={{ fontSize: 11, color: "#374151" }}>
          Height
          <input type="number" style={inputStyle} value={layer.height} onClick={(e) => e.stopPropagation()} onChange={(e) => onUpdate({ height: Number(e.target.value) })} />
        </label>
      </div>
    </div>
  );
}

export function LayersPanel({
  layers,
  selectedId,
  onSelect,
  onUpdate,
  onRemove,
  onAdd,
}: {
  layers: Layer[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onUpdate: (id: string, patch: Partial<Layer>) => void;
  onRemove: (id: string) => void;
  onAdd: () => void;
}) {
  return (
    <div style={{ width: 300, borderLeft: "1px solid #e5e7eb", padding: 12, display: "flex", flexDirection: "column", gap: 8, overflowY: "auto" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h3 style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", margin: 0, textTransform: "uppercase" }}>Layers</h3>
        <button onClick={onAdd} style={{ fontSize: 12, padding: "4px 10px", border: "1px solid #d1d5db", borderRadius: 6, background: "#fff", cursor: "pointer" }}>
          + Add layer
        </button>
      </div>
      {layers.length === 0 && <p style={{ fontSize: 12, color: "#9ca3af" }}>No layers yet.</p>}
      {layers.map((layer) => (
        <LayerRow
          key={layer.id}
          layer={layer}
          isSelected={selectedId === layer.id}
          onSelect={() => onSelect(layer.id)}
          onUpdate={(patch) => onUpdate(layer.id, patch)}
          onRemove={() => onRemove(layer.id)}
        />
      ))}
    </div>
  );
}
