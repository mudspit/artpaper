"use client";

import { useMemo, useState } from "react";
import { TEMPLATES, type Base } from "@/lib/templates";

const ALL_BASES: (Base | "all")[] = [
  "all",
  "fade",
  "slide",
  "scale",
  "rotate",
  "flip",
  "skew",
  "bounce",
  "elastic",
  "blur",
  "zoom",
];

export function TemplateGallery({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const [filter, setFilter] = useState<Base | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return TEMPLATES.filter((t) => (filter === "all" || t.base === filter) && t.name.toLowerCase().includes(query.toLowerCase()));
  }, [filter, query]);

  return (
    <div style={{ width: 280, borderRight: "1px solid #e5e7eb", display: "flex", flexDirection: "column", minHeight: 0 }}>
      <div style={{ padding: 10, borderBottom: "1px solid #e5e7eb" }}>
        <input
          placeholder="Search templates..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ width: "100%", border: "1px solid #d1d5db", borderRadius: 6, padding: "6px 8px", fontSize: 13, boxSizing: "border-box" }}
        />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 8 }}>
          {ALL_BASES.map((b) => (
            <button
              key={b}
              onClick={() => setFilter(b)}
              style={{
                fontSize: 11,
                padding: "3px 8px",
                borderRadius: 999,
                border: "1px solid " + (filter === b ? "#3b82f6" : "#d1d5db"),
                background: filter === b ? "#3b82f6" : "#fff",
                color: filter === b ? "#fff" : "#374151",
                cursor: "pointer",
                textTransform: "capitalize",
              }}
            >
              {b}
            </button>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: 8 }}>
        <p style={{ fontSize: 11, color: "#9ca3af", margin: "0 0 6px 4px" }}>{filtered.length} templates</p>
        {filtered.map((t) => (
          <button
            key={t.id}
            onClick={() => onSelect(t.id)}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              fontSize: 12,
              padding: "8px 10px",
              marginBottom: 4,
              borderRadius: 6,
              border: "1px solid " + (selectedId === t.id ? "#3b82f6" : "#e5e7eb"),
              background: selectedId === t.id ? "#eff6ff" : "#fff",
              cursor: "pointer",
            }}
          >
            {t.name}
          </button>
        ))}
      </div>
    </div>
  );
}
