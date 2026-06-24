"use client";

import { downloadMultipleFiles, downloadSingleFile, type ExportFiles } from "@/lib/exportCode";

export function ExportButtons({ name, getFiles }: { name: string; getFiles: () => ExportFiles }) {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <button
        onClick={() => downloadSingleFile(name, getFiles())}
        style={{ fontSize: 12, padding: "5px 10px", border: "1px solid #d1d5db", borderRadius: 6, background: "#fff", cursor: "pointer" }}
      >
        ⬇ Export (single file)
      </button>
      <button
        onClick={() => downloadMultipleFiles(name, getFiles())}
        style={{ fontSize: 12, padding: "5px 10px", border: "1px solid #d1d5db", borderRadius: 6, background: "#fff", cursor: "pointer" }}
      >
        ⬇ Export (HTML+CSS+JS)
      </button>
    </div>
  );
}
