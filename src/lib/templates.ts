export type Ease =
  | "power1.out"
  | "power2.out"
  | "power3.out"
  | "back.out(1.7)"
  | "elastic.out(1,0.5)"
  | "bounce.out"
  | "circ.out"
  | "expo.out";

export interface AnimParams {
  duration: number;
  delay: number;
  ease: Ease;
  distanceX: number;
  distanceY: number;
  rotation: number;
  scaleFrom: number;
  opacityFrom: number;
  blurFrom: number; // px
  skewFrom: number; // deg
  stagger: number; // used only when animating multiple chars/words (not in this v1 stage, kept for future text-splitting)
}

export type Base = "fade" | "slide" | "scale" | "rotate" | "flip" | "skew" | "bounce" | "elastic" | "blur" | "zoom";
export type Direction = "up" | "down" | "left" | "right" | "none";
export type Variant = "subtle" | "dramatic";

export interface Template {
  id: string;
  name: string;
  base: Base;
  direction: Direction;
  variant: Variant;
  defaultParams: AnimParams;
}

const BASES: Base[] = ["fade", "slide", "scale", "rotate", "flip", "skew", "bounce", "elastic", "blur", "zoom"];
const DIRECTIONS: Direction[] = ["up", "down", "left", "right", "none"];
const VARIANTS: Variant[] = ["subtle", "dramatic"];

const BASE_LABEL: Record<Base, string> = {
  fade: "Fade",
  slide: "Slide",
  scale: "Scale",
  rotate: "Rotate",
  flip: "Flip",
  skew: "Skew",
  bounce: "Bounce",
  elastic: "Elastic",
  blur: "Blur",
  zoom: "Zoom",
};

const DIR_LABEL: Record<Direction, string> = {
  up: "Up",
  down: "Down",
  left: "Left",
  right: "Right",
  none: "Center",
};

const BASE_EASE: Record<Base, Ease> = {
  fade: "power1.out",
  slide: "power2.out",
  scale: "power2.out",
  rotate: "power2.out",
  flip: "back.out(1.7)",
  skew: "power1.out",
  bounce: "bounce.out",
  elastic: "elastic.out(1,0.5)",
  blur: "circ.out",
  zoom: "expo.out",
};

function dirVector(direction: Direction): { dx: number; dy: number; sign: number } {
  switch (direction) {
    case "up":
      return { dx: 0, dy: 1, sign: 1 };
    case "down":
      return { dx: 0, dy: -1, sign: -1 };
    case "left":
      return { dx: 1, dy: 0, sign: 1 };
    case "right":
      return { dx: -1, dy: 0, sign: -1 };
    default:
      return { dx: 0, dy: 0, sign: 1 };
  }
}

function buildDefaultParams(base: Base, direction: Direction, variant: Variant): AnimParams {
  const intensity = variant === "subtle" ? 1 : 2.2;
  const { dx, dy, sign } = dirVector(direction);
  const baseDistance = 40 * intensity;

  const params: AnimParams = {
    duration: variant === "subtle" ? 0.6 : 1.1,
    delay: 0,
    ease: BASE_EASE[base],
    distanceX: dx * baseDistance,
    distanceY: dy * baseDistance,
    rotation: 0,
    scaleFrom: 1,
    opacityFrom: 0,
    blurFrom: 0,
    skewFrom: 0,
    stagger: 0.04,
  };

  switch (base) {
    case "fade":
      params.opacityFrom = 0;
      params.distanceX = dx * baseDistance * 0.3;
      params.distanceY = dy * baseDistance * 0.3;
      break;
    case "slide":
      params.opacityFrom = 0;
      if (direction === "none") {
        params.distanceY = baseDistance;
      }
      break;
    case "scale":
      params.scaleFrom = variant === "subtle" ? 0.85 : 0.3;
      params.opacityFrom = 0;
      break;
    case "rotate":
      params.rotation = sign * (variant === "subtle" ? 25 : 90) || (variant === "subtle" ? 25 : 90);
      params.opacityFrom = 0;
      break;
    case "flip":
      params.rotation = direction === "left" || direction === "right" ? 0 : 0;
      params.scaleFrom = 1;
      params.opacityFrom = 0;
      // flip uses rotation on a perpendicular axis conceptually; represented via rotation deg for 2D approximation
      params.rotation = direction === "left" ? -100 : direction === "right" ? 100 : direction === "up" ? 100 : direction === "down" ? -100 : 100;
      break;
    case "skew":
      params.skewFrom = sign * (variant === "subtle" ? 15 : 35) || (variant === "subtle" ? 15 : 35);
      params.opacityFrom = 0;
      break;
    case "bounce":
      params.distanceY = direction === "up" || direction === "none" ? baseDistance * 1.5 : params.distanceY;
      params.opacityFrom = 0;
      break;
    case "elastic":
      params.scaleFrom = variant === "subtle" ? 0.6 : 0.1;
      params.opacityFrom = 0;
      break;
    case "blur":
      params.blurFrom = variant === "subtle" ? 8 : 20;
      params.opacityFrom = 0;
      break;
    case "zoom":
      params.scaleFrom = variant === "subtle" ? 1.4 : 2.2;
      params.opacityFrom = 0;
      break;
  }

  return params;
}

export const TEMPLATES: Template[] = BASES.flatMap((base) =>
  DIRECTIONS.flatMap((direction) =>
    VARIANTS.map((variant) => {
      const id = `${base}-${direction}-${variant}`;
      const name = `${BASE_LABEL[base]} ${DIR_LABEL[direction]} (${variant === "subtle" ? "Subtle" : "Dramatic"})`;
      return {
        id,
        name,
        base,
        direction,
        variant,
        defaultParams: buildDefaultParams(base, direction, variant),
      };
    })
  )
);

export function getTemplate(id: string): Template | undefined {
  return TEMPLATES.find((t) => t.id === id);
}
