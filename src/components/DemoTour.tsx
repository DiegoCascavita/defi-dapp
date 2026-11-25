"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

type DemoStep = {
  id: string;
  title: string;
  body: string;
  /** CSS selector to scroll/highlight; empty = hero / suite overview */
  target?: string;
};

const STEPS: DemoStep[] = [
  {
    id: "suite",
    title: "Cascade DeFi suite",
    body: "Cascade: stablecoin → lending → vault → dapp on Sepolia. Built by Diego Cascavita as a José-Cruz-style portfolio.",
  },
  {
    id: "connect",
    title: "Wallet & network",
    body: "Connect wallet / Sepolia network. Injected MetaMask or Anvil burner locally — this tour reads live Sepolia contracts.",
    target: ".site-header",
  },
  {
    id: "stablecoin",
    title: "DSC stablecoin chapter",
    body: "Mint / manage DSC stablecoin against collateral (defi-stablecoin: DSCEngine + OracleLib). Lending desk borrows mock DAI; DSC is the suite’s chapter-1 overcollateralized USD stable.",
    target: ".hero",
  },
  {
    id: "market",
    title: "Lending market pulse",
    body: "Live LendingPool on Sepolia — dual-oracle priced WETH collateral and DAI liquidity. Pool pulse shows available liquidity, debt, and your balances.",
    target: ".overview-panel",
  },
  {
    id: "health",
    title: "Health factor",
    body: "Supply collateral / borrow (health factor). Liquidatable below 1.0 — threshold ≈ 80% LTV / 125% collateralization.",
    target: ".health-panel",
  },
  {
    id: "actions",
    title: "Desk actions",
    body: "Approve once, then supply DAI, post WETH collateral, borrow or repay. Same flow interviewers expect from an overcollateralized money market.",
    target: ".actions-panel",
  },
  {
    id: "liquidate",
    title: "Liquidation / risk path",
    body: "Liquidation / risk path — cover under-water debt (HF < 1) and receive WETH plus a 5% bonus. Shown as UI (safe to leave untriggered on mainnet-style demos).",
    target: ".liquidate-panel",
  },
  {
    id: "vault",
    title: "Cascade Vault",
    body: "Deposit into ERC-4626 CascadeVault (cvWETH over Sepolia WETH) with IdleStrategy — portfolio yield demo, not production APY.",
    target: ".vault-panel",
  },
  {
    id: "close",
    title: "Suite on Sepolia",
    body: "LendingPool · CascadeVault · IdleStrategy live on Sepolia. Repos: defi-stablecoin → defi-lending → defi-dapp → defi-vault. Diego Cascavita portfolio.",
    target: ".site-footer",
  },
];

const AUTO_MS = 28_000;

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

  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  const step = STEPS[Math.min(index, STEPS.length - 1)];
  const progress = useMemo(
    () => `${index + 1} / ${STEPS.length}`,
    [index],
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
  }, [enabled, auto, visible, index]);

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
      <div className="demo-popup">
        <div className="demo-popup-meta">
          <span className="demo-badge">Cascade demo</span>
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
        <p className="demo-credit">Diego Cascavita · Cascade suite · Sepolia</p>
      </div>
    </div>
  );
}
