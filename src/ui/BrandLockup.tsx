/**
 * The name in the logotype face with the mark after it (DAW-29.4): the head of the welcome card, on
 * the start dialog and the sign-in screen.
 */
import { BrandMark } from "./BrandMark";

/**
 * `size` is the mark's, in px; the name is scaled from it so the lockup keeps its proportions, and
 * steps down with the viewport so it still fits the card on a narrow phone.
 */
export function BrandLockup({ size = 56 }: { size?: number }): React.ReactElement {
  return (
    // The greeting under it says the name for screen readers, so they hear it once, there.
    <span aria-hidden="true" className="inline-flex items-center gap-3">
      <span className="logotype text-strong leading-none" style={{ fontSize: `min(${size * 0.86}px, 12vw)` }}>
        Corrente
      </span>
      <BrandMark size={size} />
    </span>
  );
}
