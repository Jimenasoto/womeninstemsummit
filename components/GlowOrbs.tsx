// A handful of soft, saturated "glow orb" blooms: hot core fading to
// transparent, like a light source rather than a flat colored blob. Purely
// decorative: absolutely positioned, pointer-events disabled, never holding
// text. Compose a scene by passing which orbs you want and where.

type OrbColor = "magenta" | "indigo" | "coral";

type OrbSpec = {
  color: OrbColor;
  size: number; // px
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
};

// Gradient + shadow colors here are the real brand hexes (#e3307c magenta,
// #7603d9 purple) written out as rgb()/rgba(). CSS custom properties can't
// be used inside another color function's alpha channel, so the box-shadow
// halo needs the literal numbers to stay in sync with globals.css.
const ORB_GRADIENTS: Record<OrbColor, string> = {
  magenta:
    "radial-gradient(circle, #ffffff 0%, var(--color-glow-magenta) 35%, rgba(227,48,124,0) 72%)",
  indigo:
    "radial-gradient(circle, #ece9fe 0%, var(--color-glow-indigo) 40%, rgba(118,3,217,0) 72%)",
  coral:
    "radial-gradient(circle, #fff1e6 0%, var(--color-glow-coral) 45%, rgba(255,107,53,0) 72%)",
};

const ORB_SHADOWS: Record<OrbColor, string> = {
  magenta: "0 0 120px 30px rgba(227,48,124,0.4)",
  indigo: "0 0 120px 30px rgba(118,3,217,0.35)",
  coral: "0 0 90px 22px rgba(255,107,53,0.35)",
};

export function GlowOrbs({ orbs }: { orbs: OrbSpec[] }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((orb, i) => (
        <span
          key={i}
          className="glow-orb"
          style={{
            width: orb.size,
            height: orb.size,
            top: orb.top,
            bottom: orb.bottom,
            left: orb.left,
            right: orb.right,
            background: ORB_GRADIENTS[orb.color],
            boxShadow: ORB_SHADOWS[orb.color],
          }}
        />
      ))}
    </div>
  );
}
