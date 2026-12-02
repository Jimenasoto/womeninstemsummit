import { type AnchorHTMLAttributes, type ButtonHTMLAttributes } from "react";
import Link from "next/link";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "ghost" | "ghost-light";

const VARIANT_CLASSES: Record<Variant, string> = {
  // Solid magenta, white text: the one unmissable CTA (Register Now). Uses the
  // AA-safe darkened magenta (6.3:1+ with white), not the exact brand hex,
  // which only clears 4.22:1, see the comment in globals.css.
  primary: "bg-magenta-deep text-white hover:bg-magenta-deep-dark",
  // White surface, violet border + text: the secondary CTA (Sponsor).
  secondary: "bg-surface text-violet border-2 border-violet hover:bg-violet hover:text-white",
  // Transparent, dark ink border: tertiary action on light backgrounds.
  ghost: "bg-transparent text-ink border-2 border-ink hover:bg-ink hover:text-white",
  // Transparent, white border: tertiary action on top of a glow/photo panel.
  "ghost-light": "bg-transparent text-white border-2 border-white hover:bg-white hover:text-ink",
};

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full font-sans font-bold text-sm sm:text-base px-6 py-3 sm:px-7 sm:py-3.5 transition-colors duration-200";

type CommonProps = {
  variant?: Variant;
  className?: string;
};

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    /** Use for links leaving the site; adds target/rel automatically. */
    external?: boolean;
  };

type ButtonAsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonProps = ButtonAsLink | ButtonAsButton;

export function Button(props: ButtonProps) {
  const { variant = "primary", className, ...rest } = props;
  const classes = clsx(BASE, VARIANT_CLASSES[variant], className);

  if ("href" in rest && rest.href) {
    const { href, external, ...anchorRest } = rest as ButtonAsLink;
    if (external || href.startsWith("http") || href.startsWith("mailto:")) {
      return (
        <a
          href={href}
          className={classes}
          target={external ?? href.startsWith("http") ? "_blank" : undefined}
          rel={external ?? href.startsWith("http") ? "noopener noreferrer" : undefined}
          {...anchorRest}
        >
          {rest.children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorRest}>
        {rest.children}
      </Link>
    );
  }

  const { ...buttonRest } = rest as ButtonAsButton;
  return (
    <button className={classes} {...buttonRest}>
      {rest.children}
    </button>
  );
}
