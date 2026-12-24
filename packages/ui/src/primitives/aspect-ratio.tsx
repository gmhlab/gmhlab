import * as React from "react"

import { cn } from "../lib/utils"

/**
 * Holds its child to a shape: `<AspectRatio ratio={16 / 9}>`. For a photo,
 * put a plain `<img className="size-full object-cover">` inside.
 */
function AspectRatio({
  ratio,
  className,
  ...props
}: React.ComponentProps<"div"> & { ratio: number }) {
  return (
    <div
      data-slot="aspect-ratio"
      style={{ "--ratio": ratio } as React.CSSProperties}
      className={cn("relative aspect-(--ratio)", className)}
      {...props}
    />
  )
}

export { AspectRatio }
