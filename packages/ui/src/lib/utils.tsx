import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import {
  type ComponentPropsWithoutRef,
  type ForwardedRef,
  forwardRef,
  type ReactNode,
} from "react"
import {
  Button as RACButton,
  Link as RACLink,
  type ButtonProps as RACButtonProps,
} from "react-aria-components"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

type RACLinkProps = ComponentPropsWithoutRef<typeof RACLink>

export type AnchorOrButtonSharedProps = {
  children?: ReactNode
  href?: string
}

export type AnchorOrButtonProps = (RACButtonProps | RACLinkProps) &
  AnchorOrButtonSharedProps

function isAnchorProps(
  props: AnchorOrButtonProps,
): props is AnchorOrButtonSharedProps & RACLinkProps {
  return "href" in props
}

/** Renders an anchor when `href` is present, a button otherwise. */
export const AnchorOrButton = forwardRef(function AnchorOrButton(
  props: AnchorOrButtonProps,
  ref: ForwardedRef<HTMLElement>,
) {
  return isAnchorProps(props) ? (
    <RACLink {...props} ref={ref as ForwardedRef<HTMLAnchorElement>} />
  ) : (
    <RACButton {...props} ref={ref as ForwardedRef<HTMLButtonElement>} />
  )
})

/** True for an absolute http(s) URL: a link that leaves the site. */
export function isExternalHref(href: string | undefined): boolean {
  return !!href && /^https?:\/\//i.test(href)
}

/**
 * The anchor props every off-site link takes: a new tab, so a reader following
 * a DOI or a partner's page never loses their place on the site, and
 * `noopener noreferrer`, so the opened page cannot reach back into ours.
 * Empty for internal links. Spread it before any explicit props so a caller
 * can still override `target`.
 */
export function externalLinkProps(
  href: string | undefined,
): { target?: "_blank"; rel?: string } {
  return isExternalHref(href)
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {}
}
