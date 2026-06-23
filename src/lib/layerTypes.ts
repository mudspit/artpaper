export type InteractionMode = "none" | "hover-parallax" | "scroll-parallax" | "click-pulse" | "drag";

export interface Layer {
  id: string;
  name: string;
  imageUrl: string | null;
  depth: number; // -1 (far background, moves opposite/slow) .. 1 (near foreground, moves a lot)
  width: number;
  height: number;
  offsetX: number; // base position offset from stage center
  offsetY: number;
  zIndex: number;
  interaction: InteractionMode;
}

let counter = 0;
export function makeLayer(partial: Partial<Layer> = {}): Layer {
  counter += 1;
  return {
    id: `layer-${Date.now()}-${counter}`,
    name: `Layer ${counter}`,
    imageUrl: null,
    depth: 0,
    width: 240,
    height: 240,
    offsetX: 0,
    offsetY: 0,
    zIndex: counter,
    interaction: "none",
    ...partial,
  };
}

export const STARTER_SCENE: Layer[] = [
  makeLayer({ name: "Background sky", depth: -0.6, zIndex: 1, width: 360, height: 360, interaction: "scroll-parallax" }),
  makeLayer({ name: "Midground hills", depth: 0, zIndex: 2, width: 300, height: 220, offsetY: 30, interaction: "hover-parallax" }),
  makeLayer({ name: "Foreground subject", depth: 1, zIndex: 3, width: 180, height: 180, offsetY: 60, interaction: "drag" }),
];
