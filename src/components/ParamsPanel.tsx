"use client";

import type { AnimParams, Ease } from "@/lib/templates";

const EASES: Ease[] = ["power1.out", "power2.out", "power3.out", "back.out(1.7)", "elastic.out(1,0.5)", "bounce.out", "circ.out", "expo.out"];

const inputStyle: React.CSSProperties = { border: "1px solid #d1d5db", borderRadius: 6, padding: "5px 8px", fontSize: 13, width: "100%", boxSizing: "border-box" };

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: "#374151" }}>
      {label}
      {children}
    </label>
  );
}

export function ParamsPanel({
  templateName,
  params,
  onChange,
  onReplay,
}: {
  templateName: string;
  params: AnimParams;
  onChange: (patch: Partial<AnimParams>) => void;
  onReplay: () => void;
}) {
  return (
    <div style={{ width: 280, borderLeft: "1px solid #e5e7eb", padding: 12, display: "flex", flexDirection: "column", gap: 10, overflowY: "auto" }}>
      <h3 style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", margin: 0, textTransform: "uppercase" }}>{templateName}</h3>

      <button
        onClick={onReplay}
        style={{ fontSize: 13, padding: "8px 0", borderRadius: 6, border: "none", background: "#3b82f6", color: "#fff", cursor: "pointer", fontWeight: 600 }}
      >
        ▶ Replay animation
      </button>

      <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <Field label="Duration (s)">
          <input type="number" step={0.1} style={inputStyle} value={params.duration} onChange={(e) => onChange({ duration: Number(e.target.value) })} />
        </Field>
        <Field label="Delay (s)">
          <input type="number" step={0.1} style={inputStyle} value={params.delay} onChange={(e) => onChange({ delay: Number(e.target.value) })} />
        </Field>
      </section>

      <Field label="Easing">
        <select style={inputStyle} value={params.ease} onChange={(e) => onChange({ ease: e.target.value as Ease })}>
          {EASES.map((e) => (
            <option key={e} value={e}>
              {e}
            </option>
          ))}
        </select>
      </Field>

      <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <Field label="Distance X (px)">
          <input type="number" style={inputStyle} value={params.distanceX} onChange={(e) => onChange({ distanceX: Number(e.target.value) })} />
        </Field>
        <Field label="Distance Y (px)">
          <input type="number" style={inputStyle} value={params.distanceY} onChange={(e) => onChange({ distanceY: Number(e.target.value) })} />
        </Field>
        <Field label="Rotation (deg)">
          <input type="number" style={inputStyle} value={params.rotation} onChange={(e) => onChange({ rotation: Number(e.target.value) })} />
        </Field>
        <Field label="Skew (deg)">
          <input type="number" style={inputStyle} value={params.skewFrom} onChange={(e) => onChange({ skewFrom: Number(e.target.value) })} />
        </Field>
        <Field label="Scale from">
          <input type="number" step={0.1} style={inputStyle} value={params.scaleFrom} onChange={(e) => onChange({ scaleFrom: Number(e.target.value) })} />
        </Field>
        <Field label="Opacity from">
          <input type="number" step={0.1} min={0} max={1} style={inputStyle} value={params.opacityFrom} onChange={(e) => onChange({ opacityFrom: Number(e.target.value) })} />
        </Field>
        <Field label="Blur from (px)">
          <input type="number" style={inputStyle} value={params.blurFrom} onChange={(e) => onChange({ blurFrom: Number(e.target.value) })} />
        </Field>
      </section>
    </div>
  );
}
