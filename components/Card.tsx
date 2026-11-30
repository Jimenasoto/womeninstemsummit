import { type ReactNode } from "react";
import clsx from "clsx";

type CardProps = {
  children: ReactNode;
  className?: string;
  /** "solid" = white card with shadow. "glass" = frosted panel over a glow scene. */
  variant?: "solid" | "glass";
};

export function Card({ children, className, variant = "solid" }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-3xl",
        variant === "solid" && "bg-surface shadow-[0_1px_3px_rgba(42,27,94,0.1),0_8px_24px_rgba(42,27,94,0.06)]",
        variant === "glass" &&
          "bg-white/60 backdrop-blur-xl shadow-[0_8px_40px_rgba(42,27,94,0.1)]",
        className
      )}
    >
      {children}
    </div>
  );
}
