// Where the 3D picture starts: how far the house is turned, how steep you look at it and how close.
// It is saved with the house, so it is the same on every device. A phone is narrow and a tablet is wide, so how close is
// not kept in meters but compared with the distance at which the whole house just fits on that screen.

/** `turn` and `tilt` in degrees: 0 is straight from the front, and straight from above. `x` and `y`: what is in the middle, from the middle of the floor. */
export type Start = { turn: number; tilt: number; zoom: number; x: number; y: number };
/** The view from above and the one from outside each have their own. */
export type Starts = { cut?: Start; outside?: Start };
export type Frame = { /** Half the size of the house. */ w: number; d: number; /** From the ground to the top. */ low: number; high: number; /** What the camera looks at. */ target: number };

const RAD = Math.PI / 180;
/** From the house to the camera: to the right, up, and to the front. */
export const towards = (turn: number, tilt: number): [number, number, number] => [Math.sin(turn * RAD) * Math.sin(tilt * RAD), Math.cos(tilt * RAD), Math.cos(turn * RAD) * Math.sin(tilt * RAD)];

/** How far away the camera has to be for the whole house to fit on a screen of this shape. */
export function fitDistance(frame: Frame, turn: number, tilt: number, aspect: number, fov: number, margin = 0.92): number {
  const [bx, by, bz] = towards(turn, tilt), a = turn * RAD, right = [Math.cos(a), 0, -Math.sin(a)], up = [by * right[2] - bz * right[1], bz * right[0] - bx * right[2], bx * right[1] - by * right[0]];
  const tall = Math.tan(fov / 2 * RAD) * margin, wide = tall * aspect; let far = 0;
  for (const x of [-frame.w, frame.w]) for (const z of [-frame.d, frame.d]) for (const y of [frame.low - frame.target, frame.high - frame.target]) {
    const dot = (v: number[]) => v[0] * x + v[1] * y + v[2] * z, near = bx * x + by * y + bz * z;
    far = Math.max(far, Math.abs(dot(right)) / wide + near, Math.abs(dot(up)) / tall + near);
  }
  return far;
}
const step = (value: number, size: number) => Math.round(value / size) * size;
const neat = (value: number) => Math.round(value * 10000) / 10000;
/** Rounded, and within what the camera can do. */
export const tidy = ({ turn, tilt, zoom, x, y }: Start): Start => ({ turn: neat(((step(turn, 0.1) + 180) % 360 + 360) % 360 - 180), tilt: neat(Math.min(Math.max(step(tilt, 0.1), 0), 89)), zoom: neat(Math.min(Math.max(step(zoom, 0.005), 0.05), 5)), x: neat(Math.min(Math.max(step(x, 0.01), -100), 100)), y: neat(Math.min(Math.max(step(y, 0.01), -100), 100)) });
