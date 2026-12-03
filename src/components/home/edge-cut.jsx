"use client";

const CUT = 22;

export function fillet(origin, fill = "#fff", hole = "transparent") {
  return `radial-gradient(circle at ${origin}, ${hole} ${CUT}px, ${fill} ${CUT + 0.5}px)`;
}

/** Soft scoops that carve a white panel into the grey page — same language as projects-cut. */
export default function EdgeCut({ side = "right", cut = CUT }) {
  const edge = side === "left" ? { left: 0 } : { right: 0 };
  const topOrigin = side === "left" ? "100% 0" : "0 0";
  const bottomOrigin = side === "left" ? "100% 100%" : "0 100%";

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[1]">
      <span
        className="absolute"
        style={{
          ...edge,
          top: -cut,
          width: cut,
          height: cut + 1,
          background: fillet(topOrigin),
        }}
      />
      <span
        className="absolute"
        style={{
          ...edge,
          bottom: -cut,
          width: cut,
          height: cut + 1,
          background: fillet(bottomOrigin),
        }}
      />
    </div>
  );
}

export { CUT };
