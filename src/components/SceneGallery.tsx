"use client";

import { SCENE_TEMPLATES } from "@/lib/sceneTemplates";

export function SceneGallery({ selectedId, onSelect }: { selectedId: string | null; onSelect: (id: string) => void }) {
  return (
    <div style={{ width: 280, borderRight: "1px solid #e5e7eb", display: "flex", flexDirection: "column", minHeight: 0, overflowY: "auto", padding: 10 }}>
      <h3 style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", margin: "0 0 8px 4px", textTransform: "uppercase" }}>Scene templates</h3>
      {SCENE_TEMPLATES.map((s) => (
        <button
          key={s.id}
          onClick={() => onSelect(s.id)}
          style={{
            display: "block",
            width: "100%",
            textAlign: "left",
            padding: "10px 10px",
            marginBottom: 6,
            borderRadius: 8,
            border: "1px solid " + (selectedId === s.id ? "#3b82f6" : "#e5e7eb"),
            background: selectedId === s.id ? "#eff6ff" : "#fff",
            cursor: "pointer",
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 600 }}>{s.name}</div>
          <div style={{ fontSize: 11, color: "#6b7280", marginTop: 2 }}>{s.description}</div>
        </button>
      ))}
    </div>
  );
}
