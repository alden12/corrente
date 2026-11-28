/**
 * The mark with the name set beside it in the logotype face (DAW-29.4): the head of the welcome card,
 * on the start dialog and the sign-in screen.
 */
import { BrandMark } from "./BrandMark";

/** `size` is the mark's, in px; the name is scaled from it so the lockup keeps its proportions. */
export function BrandLockup({ size = 56 }: { size?: number }): React.ReactElement {
  return (
    // The heading under it already says the name, so a screen reader hears it once, there.
    <span aria-hidden="true" className="inline-flex items-center gap-3">
      <BrandMark size={size} />
      <span className="logotype text-strong leading-none" style={{ fontSize: size * 0.68 }}>
        Corrente
      </span>
    </span>
  );
}
