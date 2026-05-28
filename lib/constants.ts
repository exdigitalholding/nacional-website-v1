export const TOTAL_FRAMES = 95;
export const FRAME_PATH = "/hero-frames/frame-";
export const FRAME_PATH_MOBILE = "/hero-frames-mobile/frame-";
export const FRAME_EXT = ".jpg";
export const FRAME_PAD = 4;

// Comprimento do scroll do hero (quanto maior, mais "lento"/impactante o scrub)
export const SCROLL_END = "+=3000";

export const formatFrame = (i: number) =>
  String(i).padStart(FRAME_PAD, "0");
