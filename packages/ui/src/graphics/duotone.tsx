import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";
import "./graphics.css";

export type DuotoneProps = ComponentPropsWithoutRef<"span">;

/**
 * Maps the `<img>` inside it onto the brand pair (navy shadows, gold
 * highlights), so mismatched program photography reads as one set. It fills
 * its parent and the photo covers it: give the parent a size, or wrap this in
 * an `AspectRatio`.
 */
export function Duotone({ className, ...props }: DuotoneProps) {
  return <span className={clsx("graphic-duotone", className)} {...props} />;
}
