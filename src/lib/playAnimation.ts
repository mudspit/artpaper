import gsap from "gsap";
import type { AnimParams } from "./templates";

export function playAnimation(target: Element, params: AnimParams): gsap.core.Tween {
  gsap.killTweensOf(target);
  gsap.set(target, {
    x: params.distanceX,
    y: params.distanceY,
    rotation: params.rotation,
    scale: params.scaleFrom,
    opacity: params.opacityFrom,
    skewX: params.skewFrom,
    filter: params.blurFrom > 0 ? `blur(${params.blurFrom}px)` : "blur(0px)",
  });
  return gsap.to(target, {
    x: 0,
    y: 0,
    rotation: 0,
    scale: 1,
    opacity: 1,
    skewX: 0,
    filter: "blur(0px)",
    duration: params.duration,
    delay: params.delay,
    ease: params.ease,
  });
}
