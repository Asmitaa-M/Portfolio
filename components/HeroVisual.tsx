import { profile } from "@/data/portfolio";

const LAYERS = [4, 6, 6, 3];
const XS = [70, 190, 310, 430];
const HEIGHT = 440;

interface Node {
  key: string;
  layer: number;
  index: number;
  x: number;
  y: number;
}

const nodes: Node[] = LAYERS.flatMap((count, layer) =>
  Array.from({ length: count }, (_, index) => ({
    key: `${layer}-${index}`,
    layer,
    index,
    x: XS[layer],
    y: 50 + ((HEIGHT - 100) / (count - 1)) * index,
  })),
);

const edges = LAYERS.slice(0, -1).flatMap((_, layer) =>
  nodes
    .filter((n) => n.layer === layer)
    .flatMap((from) =>
      nodes
        .filter((n) => n.layer === layer + 1)
        .map((to) => ({
          key: `${from.key}>${to.key}`,
          from,
          to,
          flowing: (from.index * 3 + to.index) % 4 === 0,
        })),
    ),
);

const chips = [
  { label: "Python", className: "left-3 top-24 sm:-left-4", delay: "0s" },
  { label: "FastAPI", className: "right-3 top-44 sm:-right-4", delay: "1.2s" },
  { label: "Next.js", className: "bottom-14 left-6 sm:left-2", delay: "2.1s" },
];

/** Decorative animated neural-network graphic. Purely visual (aria-hidden). */
export function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[520px] rounded-2xl border border-line bg-surface/50 p-4 shadow-card backdrop-blur-md"
    >
      <div className="flex items-center gap-3 border-b border-line pb-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent2 text-sm font-bold text-accent-fg">
          {profile.name.charAt(0)}
        </span>
        <div className="leading-tight">
          <p className="text-sm font-medium">{profile.name}</p>
          <p className="font-mono text-[11px] text-muted">
            AI &amp; Data Science
          </p>
        </div>
        <div className="ml-auto flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
        </div>
      </div>

      <svg
        viewBox={`0 0 500 ${HEIGHT}`}
        className="mt-2 h-auto w-full"
        role="presentation"
      >
        {edges.map((edge) => (
          <line
            key={edge.key}
            x1={edge.from.x}
            y1={edge.from.y}
            x2={edge.to.x}
            y2={edge.to.y}
            className={edge.flowing ? "flow-line stroke-accent2" : "stroke-accent/20"}
            strokeWidth={edge.flowing ? 1.5 : 1}
          />
        ))}
        {nodes.map((node) => (
          <g key={node.key}>
            <circle
              cx={node.x}
              cy={node.y}
              r={13}
              className="node-glow fill-accent/15"
              style={{ animationDelay: `${((node.index + node.layer) % 5) * 0.4}s` }}
            />
            <circle
              cx={node.x}
              cy={node.y}
              r={6.5}
              strokeWidth={1.75}
              className="fill-surface stroke-accent"
            />
          </g>
        ))}
      </svg>

      <p className="mt-1 text-center font-mono text-[11px] text-muted">
        input → hidden → output
      </p>

      {chips.map((chip) => (
        <span
          key={chip.label}
          style={{ animationDelay: chip.delay }}
          className={`float-chip absolute rounded-lg border border-line bg-bg/80 px-3 py-1.5 font-mono text-xs text-fg shadow-card backdrop-blur ${chip.className}`}
        >
          {chip.label}
        </span>
      ))}
    </div>
  );
}
