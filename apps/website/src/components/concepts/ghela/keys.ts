import type { RoomKey } from "./Room";

/** Camera path of the L4 room (desktop, then phones). Shared by the page and the still renderer. */
export const ROOM_KEYS: RoomKey[] = [
  { pos: [2.9, 1.55, 3.7], target: [-0.3, 0.9, -0.4], tod: 0.03 },
  { pos: [-1.25, 1.15, 2.6], target: [0.15, 0.6, -0.15], tod: 0.27 },
  { pos: [2.5, 2.2, 2.9], target: [0.2, 0.85, 0], tod: 0.45, explode: 2.2 },
  { pos: [0.95, 0.82, 1.15], target: [0.38, 0.58, 0.12], tod: 0.52 },
  { pos: [2.3, 1.35, 3.0], target: [0.25, 0.5, 0.2], tod: 0.58 },
  { pos: [2.7, 1.3, 3.3], target: [0.4, 0.85, -0.6], tod: 1 },
];
export const ROOM_KEYS_M: RoomKey[] = [
  { pos: [0.9, 1.5, 4.6], target: [0.0, 0.8, -0.3], tod: 0.03 },
  { pos: [-1.1, 1.2, 3.2], target: [0.15, 0.65, -0.1], tod: 0.27 },
  { pos: [1.2, 2.4, 3.9], target: [0.2, 0.9, 0], tod: 0.45, explode: 2.2 },
  { pos: [0.85, 0.95, 1.9], target: [0.35, 0.6, 0.1], tod: 0.52 },
  { pos: [1.2, 1.5, 4.0], target: [0.25, 0.55, 0.2], tod: 0.58 },
  { pos: [1.3, 1.4, 4.3], target: [0.5, 0.9, -0.6], tod: 1 },
];
