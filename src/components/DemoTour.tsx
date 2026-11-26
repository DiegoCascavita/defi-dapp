"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { isAnvilMode } from "@/lib/network";

type DemoStep = {
  id: string;
  title: string;
  body: string;
  /** CSS selector to scroll/highlight; empty = hero / suite overview */
  target?: string;
  /** Emphasize end-of-demo recap overlay */
  summary?: boolean;
};

function buildSteps(): DemoStep[] {
  const net = isAnvilMode ? "Anvil (local)" : "Sepolia";
  return [
    {
      id: "suite",
      title: "Cascade DeFi suite",
      body: "Cascade: stablecoin → lending → vault → dapp. Built by Diego Cascavita — DeFi portfolio on Sepolia (this desk: live UI).",
    },
    {
      id: "connect",
      title: "Wallet & network",
      body: `Connect wallet / ${net}. Use Anvil account locally or MetaMask on Sepolia.`,
      target: ".site-header",
    },
    {
      id: "stablecoin",
      title: "DSC stablecoin chapter",
      body: "Mint / manage DSC against collateral (defi-stablecoin). This desk borrows DAI from the lending market.",
      target: ".hero",
    },
    {
      id: "actions",
      title: "Supply · collateral · borrow",
      body: "Fill amounts: supply DAI liquidity, post WETH collateral, borrow against health factor.",
      target: ".actions-panel",
    },
    {
      id: "health",
      title: "Health factor",
      body: "Watch HF after collateral / borrow. Liquidatable below 1.0 (~125% collateralization).",
      target: ".health-panel",
    },
    {
      id: "liquidate",
      title: "Liquidation / risk path",
      body: "Cover underwater debt (HF < 1) for WETH + 5% bonus — risk path UI.",
      target: ".liquidate-panel",
    },
    {
      id: "vault",
      title: "Cascade Vault",
      body: "Deposit into ERC-4626 CascadeVault — portfolio yield demo, not production APY.",
      target: ".vault-panel",
    },
    {
      id: "summary",
      title: "What we just did",
      body: "1) Connect wallet  2) Mint test tokens  3) Supply DAI  4) Post WETH collateral  5) Borrow + check health factor  6) Liquidate UI  7) CascadeVault deposit. Built by Diego Cascavita — DeFi portfolio.",
      target: ".desk",
      summary: true,
    },
  ];
}

const AUTO_MS = 3_500;

/**
 * Interview-quality English overlay tour.
 * Enable with ?demo=1 (or ?demo=auto for timed advance).
 * Session-only / portfolio demo — not required for production UX.
 */
export function DemoTour() {
  const params = useSearchParams();
  const demo = params.get("demo");
  const enabled = demo === "1" || demo === "true" || demo === "auto";
  const auto = demo === "auto";

  const STEPS = useMemo(() => buildSteps(), []);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  const step = STEPS[Math.min(index, STEPS.length - 1)];
  const progress = useMemo(
    () => `${index + 1} / ${STEPS.length}`,
    [index, STEPS.length],
  );

  const focusTarget = useCallback((selector?: string) => {
    document
      .querySelectorAll(".demo-spotlight")
      .forEach((el) => el.classList.remove("demo-spotlight"));
    if (!selector) return;
    const el = document.querySelector(selector);
    if (!el) return;
    el.classList.add("demo-spotlight");
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  useEffect(() => {
    if (!enabled || !visible) return;
    focusTarget(step.target);
  }, [enabled, visible, step, focusTarget]);

  useEffect(() => {
    if (!enabled || !auto || !visible) return;
    if (index >= STEPS.length - 1) return;
    const t = window.setTimeout(() => setIndex((i) => i + 1), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [enabled, auto, visible, index, STEPS.length]);

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add("demo-mode");
    return () => {
      document.body.classList.remove("demo-mode");
      document
        .querySelectorAll(".demo-spotlight")
        .forEach((el) => el.classList.remove("demo-spotlight"));
    };
  }, [enabled]);

  if (!enabled || !visible) return null;

  const isLast = index >= STEPS.length - 1;

  return (
    <div className="demo-tour" role="dialog" aria-label="Cascade demo tour">
      <div className={step.summary ? "demo-popup demo-popup-summary" : "demo-popup"}>
        <div className="demo-popup-meta">
          <span className="demo-badge">
            {step.summary ? "Demo summary" : "Cascade demo"}
          </span>
          <span className="demo-progress">{progress}</span>
        </div>
        <h3 className="demo-popup-title">{step.title}</h3>
        <p className="demo-popup-body">{step.body}</p>
        <div className="demo-popup-actions">
          <button
            type="button"
            className="btn btn-ghost"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
          >
            Back
          </button>
          {!isLast ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setIndex((i) => Math.min(STEPS.length - 1, i + 1))}
            >
              Next
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setVisible(false);
                document
                  .querySelectorAll(".demo-spotlight")
                  .forEach((el) => el.classList.remove("demo-spotlight"));
              }}
            >
              Done
            </button>
          )}
        </div>
        <p className="demo-credit">Diego Cascavita · Cascade suite · DeFi portfolio</p>
      </div>
    </div>
  );
}
