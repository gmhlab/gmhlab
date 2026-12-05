import clsx from "clsx";
import { Image } from "../../primitives/image/image";
import { ComponentPropsWithoutRef } from "react";
import "./section.css";

export type SectionProps = ComponentPropsWithoutRef<
  "section" | "header" | "footer" | "article"
> & {
  elementType?: "section" | "header" | "footer" | "article";
  padding?: "0" | "400" | "600" | "800" | "1200" | "1600" | "4000";
  paddingTop?: "0" | "400" | "600" | "800" | "1200" | "1600" | "4000";
  paddingBottom?: "0" | "400" | "600" | "800" | "1200" | "1600" | "4000";
} & (
    | {
        variant?: "brand" | "neutral" | "stroke" | "subtle" | "tint";
        src?: undefined;
      }
    | {
        variant: "image";
        /**
         * An image src
         */
        src: string;
      }
  );
export function Section({
  children,
  className,
  elementType = "section",
  padding,
  paddingBottom,
  paddingTop,
  ...props
}: SectionProps) {
  const { variant = "subtle", ...spreadProps } = props;
  const classNames = clsx(
    className,
    "section",
    `section-variant-${props.variant}`,
    // A brand band is a navy island: every colour role inside it is
    // re-declared for GW Blue (tokens' .navy), in both modes.
    props.variant === "brand" && "navy",
    `section-padding-top-${paddingTop || padding || "600"}`,
    `section-padding-bottom-${paddingBottom || padding || "600"}`,
  );
  const image =
    props.variant === "image" ? (
      <Image
        alt="Background image"
        role="presentation"
        src={props.src}
        size="fill"
        aspectRatio="fill"
        className="section-image"
      />
    ) : null;
  switch (elementType) {
    case "section":
      return (
        <section className={classNames} {...spreadProps}>
          {image} {children}
        </section>
      );
    case "header":
      return (
        <header className={classNames} {...spreadProps}>
          {image} {children}
        </header>
      );
    case "footer":
      return (
        <footer className={classNames} {...spreadProps}>
          {image} {children}
        </footer>
      );
    case "article":
      return (
        <article className={classNames} {...spreadProps}>
          {image} {children}
        </article>
      );
  }
}