import clsx from "clsx";
import type { PricingPlan, Product } from "@gmhlab/core";
import { useMediaQuery } from "../../hooks";
import { IconStar } from "../../icons";
import { Flex } from "../../layouts";
import {
  AspectRatio,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Text,
  TextHeading,
  TextList,
  TextListItem,
  TextPrice,
  TextPriceProps,
  TextSmall,
  TextStrong,
  TextSubheading,
} from "../../primitives";
import {
  ComponentPropsWithoutRef,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnchorOrButton, AnchorOrButtonProps } from "../../lib/utils";
import "./cards.css";

export type CardProps = ComponentPropsWithoutRef<"div"> & {
  /**
   * The alignment of the card content.
   */
  align?: "start" | "center" | "end";
  /**
   * The initial direction of the card.
   * All cards become vertical on mobile.
   */
  direction?: "horizontal" | "vertical";
  /**
   * The interaction props for the Card.
   * If present, the card itself is pressable.
   * AnchorOrButtonProps extend either button or anchor behavior.
   */
  interactionProps?: AnchorOrButtonProps;
  /**
   * An asset for the card.
   * Can be an Icon or an Image instance.
   */
  asset?: React.ReactNode;
  /**
   * Padding can be none, 600, or 800
   */
  padding?: "600" | "800";
  /**
   * Style variation of the card.
   */
  variant?: "default" | "stroke" | "brand";
};

/**
 * The basic card generic component that can be used to create vanity card components.
 */
export function Card({
  align = "start",
  children,
  className,
  direction = "vertical",
  interactionProps,
  variant = "default",
  asset,
  padding,
  ...props
}: CardProps) {
  const { isMobile } = useMediaQuery();
  const classNames = clsx(
    className,
    "card",
    `card-align-${align}`,
    `card-direction-${isMobile ? "vertical" : direction}`,
    `card-padding-${padding ? padding : "0"}`,
    `card-variant-${variant}`,
    // A brand card is a navy island; any other card is paper, even on a
    // navy band (tokens' .navy / .paper re-declare the colour roles).
    variant === "brand" ? "navy" : "paper",
  );
  return (
    <div className={classNames} {...props}>
      {asset && <div className="card-asset">{asset}</div>}
      <div className="card-content">{children}</div>
      {interactionProps && (
        <AnchorOrButton className="card-interaction" {...interactionProps} />
      )}
    </div>
  );
}

export type PricingCardProps = {
  /**
   * The sku for the tier
   */
  sku: string;
  /**
   * The billing interval
   */
  interval: "month" | "year";
  /**
   * The heading for the price point
   */
  heading: string;
  /**
   * The price excluding currency
   */
  price: TextPriceProps["price"];
  /**
   * The price currency
   */
  priceCurrency: TextPriceProps["currency"];
  /**
   * The text for price per
   */
  priceLabel?: TextPriceProps["label"];
  /**
   * Size of the pricing
   */
  size?: TextPriceProps["size"];
  /**
   * Card variant
   */
  variant?: CardProps["variant"];
  /**
   * The text labeling the action button
   */
  action: string;
  /**
   * The action icon
   */
  actionIcon?: ReactNode;
  /**
   * The action variant
   */
  actionVariant?: ComponentPropsWithoutRef<typeof Button>["variant"];
  /**
   * The action is disabled
   */
  actionDisabled?: boolean;
  /**
   * The action of the button.
   */
  onAction: () => void;
  /**
   * List of items to map to a TextList instance
   */
  list?: string[];
  /**
   * List of items to render as a slot
   */
  listSlot?: ReactNode;
};

/**
 * Converts a PricingPlan to a PricingCardProps object.
 */
export function pricingPlanToPricingCardProps(
  plan: PricingPlan,
  index: number,
  currentPlan?: PricingPlan,
  setCurrentPlan?: (plan: PricingPlan) => void,
): PricingCardProps {
  const isActive = currentPlan?.id === plan.id;
  const level = parseInt(plan.sku.split("-")[0]);
  const levelCurrent = currentPlan
    ? parseInt(currentPlan?.sku.split("-")[0])
    : null;
  const levelUpgrade = levelCurrent && levelCurrent < level;
  const levelDowngrade = levelCurrent && levelCurrent > level;
  const goAnnual = levelCurrent === level && currentPlan?.interval === "month";
  const goMonthly = levelCurrent === level && currentPlan?.interval === "year";
  const action = isActive
    ? "Current Plan"
    : levelUpgrade
      ? `Upgrade to ${plan.name}`
      : levelDowngrade
        ? `Downgrade to ${plan.name}`
        : goAnnual
          ? `Go Annual`
          : goMonthly
            ? `Go Monthly`
            : `Select ${plan.name}`;
  return {
    sku: plan.sku,
    interval: plan.interval,
    list: plan.features,
    heading: plan.name,
    priceCurrency: plan.currency,
    action,
    actionDisabled: isActive,
    actionVariant: index === 1 ? "outline" : "default",
    variant: index === 1 ? "brand" : "stroke",
    price: plan.price.toString(),
    priceLabel: plan.interval === "month" ? "/ mo" : "/ yr",
    onAction: () =>
      setCurrentPlan
        ? setCurrentPlan(plan)
        : console.log(`Selected ${plan.name}`),
  };
}

/**
 * This is used to show a loading state for PricingCard.
 * It has no props, but accepts a size prop to determine the size of the card.
 */
export function PricingCardSkeleton({
  size,
}: {
  size: PricingCardProps["size"];
}) {
  return (
    <Card
      variant="stroke"
      padding={size === "large" ? "800" : "600"}
      direction="vertical"
    >
      <Flex
        direction={size === "large" ? "column" : "row"}
        alignPrimary={size === "large" ? "center" : "space-between"}
        alignSecondary="center"
        gap={size === "large" ? "400" : undefined}
      >
        <TextHeading>&nbsp;</TextHeading>
        <TextPrice
          size={size}
          label="&nbsp;"
          currency="&nbsp;"
          price="&nbsp;"
        />
      </Flex>
      <TextList density={size === "large" ? "default" : "tight"}>
        {[<>&nbsp;</>, <>&nbsp;</>, <>&nbsp;</>].map((item, i) => (
          <TextListItem key={i}>{item}</TextListItem>
        ))}
      </TextList>

      <Flex alignPrimary="stretch">
        <Button className="flex-1" disabled variant="default">
          &nbsp;
        </Button>
      </Flex>
    </Card>
  );
}

/**
 * A card that demonstrates price point and value, often in comparison to other cards.
 */
export function PricingCard({
  heading,
  action,
  actionVariant = "default",
  actionIcon,
  actionDisabled,
  onAction,
  price,
  priceCurrency,
  priceLabel = "/ mo",
  size = "large",
  variant = "stroke",
  ...props
}: PricingCardProps) {
  return (
    <Card
      {...props}
      variant={variant}
      padding={size === "large" ? "800" : "600"}
      direction="vertical"
    >
      <Flex
        direction={size === "large" ? "column" : "row"}
        alignPrimary={size === "large" ? "center" : "space-between"}
        alignSecondary="center"
        gap={size === "large" ? "400" : undefined}
      >
        <TextHeading>{heading}</TextHeading>
        <TextPrice
          size={size}
          label={priceLabel}
          currency={priceCurrency}
          price={price}
        />
      </Flex>
      {props.list ? (
        <TextList density={size === "large" ? "default" : "tight"}>
          {props.list.map((item) => (
            <TextListItem key={item}>{item}</TextListItem>
          ))}
        </TextList>
      ) : (
        props.listSlot
      )}

      <Flex alignPrimary="stretch">
        <Button
          className="flex-1"
          disabled={actionDisabled}
          variant={actionVariant}
          onClick={onAction}
        >
          {action}
          {actionIcon}
        </Button>
      </Flex>
    </Card>
  );
}

/**
 * Converts a Product to ProductInfoCardProps object.
 */
export function productToProductInfoCardProps(
  product: Product,
): ProductInfoCardProps {
  return {
    heading: product.name,
    price: product.price.toString(),
    description: product.description,
    rating: product.rating,
    asset: (
      <AspectRatio ratio={4 / 3} className="w-full overflow-hidden rounded-sm">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="size-full object-cover"
        />
      </AspectRatio>
    ),
  };
}

export type ProductInfoCardProps = Pick<CardProps, "asset"> & {
  /**
   * The product name
   */
  heading: string;
  /**
   * The price excluding currency
   */
  price: string;
  /**
   * The description of the product
   */
  description: string;
  /**
   * The rating for the product
   */
  rating: number;
};

/**
 * This is used to show a loading state for ProductInfoCard.
 * It has no props, but accepts a size prop to determine the size of the card.
 */

export function ProductInfoCardSkeleton({}: {}) {
  return (
    <Card
      padding="600"
      direction="vertical"
      variant="stroke"
      asset={
        <AspectRatio
          ratio={4 / 3}
          className="w-full rounded-sm bg-surface-container-low"
        />
      }
    >
      <Flex direction="column" gap="200">
        <TextSubheading lineClamp={1}>&nbsp;</TextSubheading>
        <TextStrong>&nbsp;</TextStrong>
        <Text lineClamp={2}>&nbsp;</Text>
      </Flex>
    </Card>
  );
}

/**
 * A card that demonstrates product information with a CTA
 */
export function ProductInfoCard({
  asset,
  heading,
  price,
  description,
  rating,
  ...props
}: ProductInfoCardProps) {
  return (
    <Card
      {...props}
      padding="600"
      direction="vertical"
      variant="stroke"
      asset={asset}
    >
      <Flex direction="column" gap="200">
        <TextSubheading lineClamp={1}>{heading}</TextSubheading>
        <TextStrong>
          ${price} ({rating} rating)
        </TextStrong>
        <Text lineClamp={2}>{description}</Text>
      </Flex>
    </Card>
  );
}

export type ReviewCardProps = {
  /**
   * The number of stars (1-5)
   */
  stars: number;
  /**
   * The title of the review
   */
  title: string;
  /**
   * The review
   */
  body: string;
  /**
   * The name of the reviewer
   */
  name: string;
  /**
   * The date of the review
   */
  date: string;
  /**
   * The avatar src
   */
  src?: string;
};

/**
 * A card demonstrating a statistic or metric
 */
export function ReviewCard({
  stars,
  title,
  body,
  name,
  date,
  src,

  ...props
}: ReviewCardProps) {
  return (
    <Card {...props} padding="600" direction="vertical" variant="stroke">
      <Flex gap="100">
        {new Array(stars).fill(0).map((_, i) => (
          <IconStar key={i} />
        ))}
      </Flex>
      <Flex direction="column" gap="100">
        <TextHeading>{title}</TextHeading>
        <TextSmall>{body}</TextSmall>
      </Flex>
      <Flex gap="200" alignSecondary="center">
        <Avatar size="lg">
          {src && <AvatarImage src={src} alt={name} />}
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <Flex direction="column">
          <TextStrong>{name}</TextStrong>
          <TextSmall>{date}</TextSmall>
        </Flex>
      </Flex>
    </Card>
  );
}

export type StatsCardProps = ComponentPropsWithoutRef<"div"> & {
  /**
   * The icon
   */
  icon?: ReactNode;
  /**
   * The stat. A leading number ("343", "2,400+", "19 countries") is what
   * `countUp` animates; the rest of the string is kept as a suffix.
   */
  stat: string;
  /**
   * The description
   */
  description: string;
  /**
   * Count the leading number up from zero the first time the card scrolls
   * into view. The server (and a no-JS reader) always gets the real value;
   * the count only runs for a card that mounts BELOW the fold, so an
   * above-the-fold stat never flashes to 0. Off under reduced motion.
   */
  countUp?: boolean;
};

const STAT_NUMBER = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/;

/** The leading-number count-up behind `StatsCard countUp`. */
function useCountUp(stat: string, enabled: boolean) {
  const [display, setDisplay] = useState(stat);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDisplay(stat);
    const el = ref.current;
    const match = STAT_NUMBER.exec(stat);
    if (!enabled || !el || !match) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen at mount: leave the server-rendered value alone.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const [, prefix, raw, suffix] = match;
    const target = Number(raw.replace(/,/g, ""));
    const decimals = raw.split(".")[1]?.length ?? 0;
    const format = (n: number) =>
      n.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: raw.includes(","),
      });
    setDisplay(`${prefix}${format(0)}`);

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - start) / 1500, 1);
          const eased = 1 - (1 - p) ** 3;
          setDisplay(
            `${prefix}${format(target * eased)}${p === 1 ? suffix : ""}`,
          );
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [stat, enabled]);

  return { ref, display };
}

/**
 * A single figure: gold top rule, serif number, short label. Sits directly on
 * whatever surface it is placed on — on a brand band the label lifts to
 * gold-300. The visible number is aria-hidden while it animates and the full
 * value is carried by a visually-hidden copy, so a screen reader never hears
 * a half-counted figure.
 */
export function StatsCard({
  icon,
  stat,
  description,
  countUp = false,
  className,
  ...props
}: StatsCardProps) {
  const { ref, display } = useCountUp(stat, countUp);
  return (
    <div ref={ref} className={clsx("stats-card", className)} {...props}>
      {icon}
      <p className="stats-card-value">
        <span aria-hidden="true">{display}</span>
        <span className="sr-only">{stat}</span>
      </p>
      {description && <p className="stats-card-label">{description}</p>}
    </div>
  );
}

export type TestimonialCardProps = {
  /**
   * The testimonial quote
   */
  heading: string;
  /**
   * The name of the author
   */
  name: string;
  /**
   * The username of the author
   */
  username: string;
  /**
   * The initials of the author
   */
  initials?: string;
  /**
   * An image url for the author
   */
  src?: string;
};

/**
 * A card demonstrating a quotation from someone
 */
export function TestimonialCard({
  heading,
  name,
  username,
  initials,
  src,
  ...props
}: TestimonialCardProps) {
  return (
    <Card {...props} padding="600" direction="vertical" variant="stroke">
      <TextHeading>{heading}</TextHeading>
      <Flex gap="200" alignSecondary="center">
        <Avatar size="lg">
          {src && <AvatarImage src={src} alt={name} />}
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <Flex direction="column">
          <TextStrong>{name}</TextStrong>
          <TextSmall>@{username}</TextSmall>
        </Flex>
      </Flex>
    </Card>
  );
}