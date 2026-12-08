type NodeProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  lines: string[];
  delay: number;
  dashed?: boolean;
  tone?: "core" | "oracle" | "ui" | "vault";
};

function Node({ x, y, w, h, title, lines, delay, dashed, tone = "core" }: NodeProps) {
  return (
    <g className="arch-in" style={{ animationDelay: `${delay}ms` }}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={14}
        className={`arch-node arch-${tone}${dashed ? " is-dashed" : ""}`}
      />
      <text x={x + w / 2} y={y + 32} textAnchor="middle" className="arch-title">
        {title}
      </text>
      {lines.map((line, i) => (
        <text
          key={line}
          x={x + w / 2}
          y={y + 58 + i * 20}
          textAnchor="middle"
          className="arch-line"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function Arrow({
  d,
  delay,
  dashed,
}: {
  d: string;
  delay: number;
  dashed?: boolean;
}) {
  return (
    <path
      d={d}
      className={dashed ? "arch-arrow is-dashed arch-in" : "arch-arrow arch-in"}
      style={{ animationDelay: `${delay}ms` }}
      markerEnd="url(#arch-head)"
    />
  );
}

export function ArchitectureDiagram() {
  return (
    <svg
      className="arch-diagram"
      viewBox="0 0 1000 540"
      role="img"
      aria-label="Cascade architecture: dApp, LendingPool with dual oracle, stablecoin engine, ERC-4626 vault and strategies"
    >
      <defs>
        <marker
          id="arch-head"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="8"
          markerHeight="8"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" className="arch-head" />
        </marker>
      </defs>

      <g className="arch-in" style={{ animationDelay: "200ms" }}>
        <rect x={14} y={140} width={972} height={366} rx={22} className="arch-chain" />
        <text x={964} y={168} textAnchor="end" className="arch-chain-label">
          Smart contracts · Sepolia / local Anvil · built with Foundry
        </text>
      </g>

      <Node
        x={30}
        y={10}
        w={940}
        h={74}
        tone="ui"
        delay={400}
        title="Next.js dApp · wagmi + viem"
        lines={["Cascade Lend desk + ERC-4626 vault panel"]}
      />

      <Node
        x={30}
        y={190}
        w={220}
        h={116}
        delay={1500}
        title="DSC Stablecoin"
        lines={["DSCEngine + OracleLib", "repo: defi-stablecoin"]}
      />
      <Node
        x={380}
        y={190}
        w={240}
        h={116}
        delay={900}
        title="LendingPool"
        lines={["supply · collateral · borrow", "repay · liquidate (HF)"]}
      />
      <Node
        x={750}
        y={190}
        w={220}
        h={116}
        tone="oracle"
        delay={1200}
        title="Dual oracle"
        lines={["Chainlink ETH/USD primary", "+ secondary · ≤1% deviation"]}
      />

      <Node
        x={240}
        y={382}
        w={250}
        h={116}
        tone="vault"
        delay={2100}
        title="CascadeVault"
        lines={["ERC-4626 + EIP-2612 permit", "withdrawal fee ≤ 0.5%"]}
      />
      <Node
        x={560}
        y={382}
        w={190}
        h={116}
        tone="vault"
        delay={2500}
        title="IdleStrategy"
        lines={["holds vault assets", "(default strategy)"]}
      />
      <Node
        x={792}
        y={382}
        w={190}
        h={116}
        tone="vault"
        dashed
        delay={2900}
        title="Lending strategy"
        lines={["optional / future", "routes to LendingPool"]}
      />

      <Arrow d="M500 84 L500 188" delay={1000} />
      <Arrow d="M750 248 L622 248" delay={1300} />
      <Arrow d="M250 248 L378 248" delay={1600} dashed />
      <Arrow d="M315 84 L315 380" delay={2200} />
      <Arrow d="M490 440 L558 440" delay={2600} />
      <Arrow d="M750 440 L790 440" delay={3000} dashed />

      <text x={36} y={530} className="arch-legend">
        solid = calls / reads · dashed = optional or shared pattern
      </text>
    </svg>
  );
}
