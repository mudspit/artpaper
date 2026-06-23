import { makeLayer, type Layer } from "./layerTypes";

export interface SceneTemplate {
  id: string;
  name: string;
  description: string;
  build: () => Layer[];
}

export const SCENE_TEMPLATES: SceneTemplate[] = [
  {
    id: "hover-parallax-3",
    name: "Hover Parallax (3 layers)",
    description: "Mouse-move parallax across background, midground, foreground.",
    build: () => [
      makeLayer({ name: "Background", depth: -0.6, zIndex: 1, width: 380, height: 380, interaction: "hover-parallax" }),
      makeLayer({ name: "Midground", depth: 0.2, zIndex: 2, width: 280, height: 260, offsetY: 20, interaction: "hover-parallax" }),
      makeLayer({ name: "Foreground", depth: 1, zIndex: 3, width: 160, height: 160, offsetY: 50, interaction: "hover-parallax" }),
    ],
  },
  {
    id: "scroll-story-4",
    name: "Scroll Story (4 layers)",
    description: "Layers drift at different speeds as you scroll the stage.",
    build: () => [
      makeLayer({ name: "Sky", depth: -1, zIndex: 1, width: 400, height: 380, offsetY: -20, interaction: "scroll-parallax" }),
      makeLayer({ name: "Mountains", depth: -0.4, zIndex: 2, width: 340, height: 240, offsetY: 40, interaction: "scroll-parallax" }),
      makeLayer({ name: "Trees", depth: 0.3, zIndex: 3, width: 280, height: 180, offsetY: 100, interaction: "scroll-parallax" }),
      makeLayer({ name: "Subject", depth: 1, zIndex: 4, width: 160, height: 160, offsetY: 160, interaction: "scroll-parallax" }),
    ],
  },
  {
    id: "click-pulse-stack",
    name: "Clickable Card Stack",
    description: "Stacked cards that pulse on click — good for feature highlights.",
    build: () => [
      makeLayer({ name: "Card 1", depth: 0, zIndex: 1, width: 220, height: 280, offsetX: -60, interaction: "click-pulse" }),
      makeLayer({ name: "Card 2", depth: 0, zIndex: 2, width: 220, height: 280, offsetX: 0, interaction: "click-pulse" }),
      makeLayer({ name: "Card 3", depth: 0, zIndex: 3, width: 220, height: 280, offsetX: 60, interaction: "click-pulse" }),
    ],
  },
  {
    id: "drag-playground",
    name: "Drag Playground",
    description: "Freely draggable tiles for arrangeable layouts or sortable boards.",
    build: () => [
      makeLayer({ name: "Tile A", depth: 0, zIndex: 1, width: 140, height: 140, offsetX: -80, offsetY: -80, interaction: "drag" }),
      makeLayer({ name: "Tile B", depth: 0, zIndex: 2, width: 140, height: 140, offsetX: 80, offsetY: -80, interaction: "drag" }),
      makeLayer({ name: "Tile C", depth: 0, zIndex: 3, width: 140, height: 140, offsetX: -80, offsetY: 80, interaction: "drag" }),
      makeLayer({ name: "Tile D", depth: 0, zIndex: 4, width: 140, height: 140, offsetX: 80, offsetY: 80, interaction: "drag" }),
    ],
  },
  {
    id: "mixed-hero",
    name: "Mixed Hero Scene",
    description: "Background scrolls, midground hovers, subject is draggable, badge pulses on click.",
    build: () => [
      makeLayer({ name: "Background", depth: -0.8, zIndex: 1, width: 400, height: 380, interaction: "scroll-parallax" }),
      makeLayer({ name: "Midground glow", depth: 0.1, zIndex: 2, width: 300, height: 240, offsetY: 20, interaction: "hover-parallax" }),
      makeLayer({ name: "Subject", depth: 1, zIndex: 3, width: 170, height: 170, offsetY: 50, interaction: "drag" }),
      makeLayer({ name: "Badge", depth: 0, zIndex: 4, width: 70, height: 70, offsetX: 120, offsetY: -60, interaction: "click-pulse" }),
    ],
  },
  {
    id: "deep-stack-6",
    name: "Deep Stack (6 layers)",
    description: "Six depth bands for a dense, dramatic hover-parallax composition.",
    build: () =>
      [-1, -0.6, -0.2, 0.2, 0.6, 1].map((depth, i) =>
        makeLayer({
          name: `Depth band ${i + 1}`,
          depth,
          zIndex: i + 1,
          width: 380 - i * 30,
          height: 380 - i * 30,
          offsetY: i * 8,
          interaction: "hover-parallax",
        })
      ),
  },
];

export function getSceneTemplate(id: string): SceneTemplate | undefined {
  return SCENE_TEMPLATES.find((s) => s.id === id);
}
