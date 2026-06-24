"use client";

import { useState } from "react";
import { SceneGallery } from "@/components/SceneGallery";
import { LayerStage } from "@/components/LayerStage";
import { LayersPanel } from "@/components/LayersPanel";
import { ExportButtons } from "@/components/ExportButtons";
import { getSceneTemplate, SCENE_TEMPLATES } from "@/lib/sceneTemplates";
import { makeLayer, type Layer } from "@/lib/layerTypes";
import { buildSceneExport } from "@/lib/exportCode";

export function ParallaxSceneStudio() {
  const [sceneId, setSceneId] = useState(SCENE_TEMPLATES[0].id);
  const [layers, setLayers] = useState<Layer[]>(() => SCENE_TEMPLATES[0].build());
  const [selectedLayerId, setSelectedLayerId] = useState<string | null>(layers[0]?.id ?? null);

  function handleSelectScene(id: string) {
    const scene = getSceneTemplate(id);
    if (!scene) return;
    setSceneId(id);
    const built = scene.build();
    setLayers(built);
    setSelectedLayerId(built[0]?.id ?? null);
  }

  function updateLayer(id: string, patch: Partial<Layer>) {
    setLayers((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }

  function removeLayer(id: string) {
    setLayers((prev) => prev.filter((l) => l.id !== id));
    setSelectedLayerId((prev) => (prev === id ? null : prev));
  }

  function addLayer() {
    const newLayer = makeLayer({ zIndex: layers.length + 1 });
    setLayers((prev) => [...prev, newLayer]);
    setSelectedLayerId(newLayer.id);
  }

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
      <div style={{ height: 44, borderBottom: "1px solid #e5e7eb", display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 14px" }}>
        <ExportButtons name={sceneId} getFiles={() => buildSceneExport(layers)} />
      </div>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <SceneGallery selectedId={sceneId} onSelect={handleSelectScene} />
        <LayerStage layers={layers} selectedId={selectedLayerId} onSelect={setSelectedLayerId} />
        <LayersPanel layers={layers} selectedId={selectedLayerId} onSelect={setSelectedLayerId} onUpdate={updateLayer} onRemove={removeLayer} onAdd={addLayer} />
      </div>
    </div>
  );
}
