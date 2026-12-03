"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { isAnvilMode } from "@/lib/network";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { DEMO_SCRIPT, DEMO_SLIDES } from "./demoScript";

type DemoStep = {
  id: string;
  title: string;
  body: string;
  /** Script section highlighted in the side column while this step is active. */
  section: string;
  /** CSS selector to scroll/highlight in the app. */
  target?: string;
  summary?: boolean;
  /** Intro slide shown full-area over the app (id in DEMO_SLIDES). */
  slide?: string;
  /** Milliseconds this step remains visible before its countdown appears. */
  dwellMs?: number;
};

function buildSteps(): DemoStep[] {
  const net = isAnvilMode ? "Anvil (local)" : "Sepolia";
  return [
    {
      id: "slide-1",
      title: "Intro 1/6 · Cascade, end to end",
      body: "A four-repo DeFi suite by Diego Cascavita.",
      section: "slide-1",
      slide: "slide-1",
      dwellMs: 8_000,
    },
    {
      id: "slide-2",
      title: "Intro 2/6 · What the app does",
      body: "Lend, borrow, monitor HF, liquidate, vault.",
      section: "slide-2",
      slide: "slide-2",
      dwellMs: 9_000,
    },
    {
      id: "slide-3",
      title: "Intro 3/6 · Architecture",
      body: "dApp, pool, dual oracle, vault, strategies.",
      section: "slide-3",
      slide: "slide-3",
      dwellMs: 13_000,
    },
    {
      id: "slide-4",
      title: "Intro 4/6 · Advanced concepts",
      body: "LTV, health factor, oracles, ERC-4626, permit.",
      section: "slide-4",
      slide: "slide-4",
      dwellMs: 12_000,
    },
    {
      id: "slide-5",
      title: "Intro 5/6 · Security",
      body: "Reentrancy, CEI, tests and CI.",
      section: "slide-5",
      slide: "slide-5",
      dwellMs: 9_000,
    },
    {
      id: "slide-6",
      title: "Intro 6/6 · The plan",
      body: "Connect to vault to summary, all live.",
      section: "slide-6",
      slide: "slide-6",
      dwellMs: 7_000,
    },
    {
      id: "connect",
      title: "Connect wallet",
      body: `Wallet on ${net} via wagmi.`,
      section: "connect",
      target: ".site-header",
    },
    {
      id: "mint",
      title: "Mint test tokens",
      body: "Faucet mints DAI and WETH (Anvil only).",
      section: "mint",
      target: ".actions-panel",
    },
    {
      id: "supply",
      title: "Supply liquidity",
      body: "Approve, then supply DAI to the lending pool.",
      section: "supply",
      target: ".actions-panel",
    },
    {
      id: "collateral",
      title: "Post collateral",
      body: "Deposit WETH. Oracles price it for the borrow limit.",
      section: "collateral",
      target: ".actions-panel",
    },
    {
      id: "borrow",
      title: "Borrow DAI",
      body: "Borrow against collateral, then watch the health factor.",
      section: "borrow",
      target: ".actions-panel",
    },
    {
      id: "health",
      title: "Health factor",
      body: "Liquidatable below 1.0 (~125% collateralization).",
      section: "borrow",
      target: ".health-panel",
    },
    {
      id: "liquidate",
      title: "Liquidation path",
      body: "Cover debt when HF < 1 and receive WETH + 5% bonus.",
      section: "liquidate",
      target: ".liquidate-panel",
    },
    {
      id: "vault",
      title: "ERC-4626 CascadeVault",
      body: "Deposit assets, receive shares, IdleStrategy behind.",
      section: "vault",
      target: ".vault-panel",
    },
    {
      id: "summary",
      title: "What we just did",
      body: "Connect → mint → supply → collateral → borrow / HF → liquidate UI → vault deposit. Built by Diego Cascavita.",
      section: "closing",
      target: ".site-footer",
      summary: true,
    },
  ];
}

const AUTO_MS = 3_500;

/**
 * Split-screen demo mode (?demo=1): app on the left, English script column on the right,
 * small English popup over the app. ?demo=auto advances steps on a timer.
 */
export function DemoTour() {
  const params = useSearchParams();
  const demo = params.get("demo");
  const enabled = demo === "1" || demo === "true" || demo === "auto";
  const auto = demo === "auto";

  const STEPS = useMemo(() => buildSteps(), []);
  const [index, setIndex] = useState(0);
  const [popupVisible, setPopupVisible] = useState(true);
  const [countdown, setCountdown] = useState<number | null>(null);
  const scriptRef = useRef<HTMLElement | null>(null);

  const step = STEPS[Math.min(index, STEPS.length - 1)];
  const progress = `${index + 1} / ${STEPS.length}`;

  const focusTarget = useCallback((selector?: string) => {
    document
      .querySelectorAll(".demo-spotlight")
      .forEach((el) => el.classList.remove("demo-spotlight"));
    if (!selector) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector(selector);
    if (!el) return;
    el.classList.add("demo-spotlight");
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  useEffect(() => {
    if (!enabled) return;
    focusTarget(step.target);
  }, [enabled, step, focusTarget]);

  useEffect(() => {
    if (!enabled) return;
    const column = scriptRef.current;
    const active = column?.querySelector<HTMLElement>(`[data-section="${step.section}"]`);
    if (!column || !active) return;
    column.scrollTo({ top: Math.max(0, active.offsetTop - 72), behavior: "smooth" });
  }, [enabled, step.section]);

  useEffect(() => {
    if (!enabled || !auto) return;
    if (index >= STEPS.length - 1) return;
    const t = window.setTimeout(() => setIndex((i) => i + 1), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [enabled, auto, index, STEPS.length]);

  useEffect(() => {
    if (!enabled || !step.dwellMs) {
      setCountdown(null);
      return;
    }
    const dwellMs = step.dwellMs;
    const startedAt = performance.now();
    const update = () => {
      const remaining = Math.ceil((dwellMs - (performance.now() - startedAt)) / 1000);
      setCountdown(remaining >= 1 && remaining <= 3 ? remaining : null);
    };
    update();
    const interval = window.setInterval(update, 100);
    return () => window.clearInterval(interval);
  }, [enabled, step]);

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

  if (!enabled) return null;

  const isLast = index >= STEPS.length - 1;
  const slide = DEMO_SLIDES.find((item) => item.id === step.slide);

  return (
    <>
      <aside className="demo-script" ref={scriptRef} aria-label="Demo script">
        <header className="demo-script-head">
          <span className="demo-script-kicker">Script · read aloud</span>
          <strong>Cascade · Diego Cascavita</strong>
        </header>
        {DEMO_SCRIPT.map((section) => (
          <section
            key={section.id}
            data-section={section.id}
            className={
              section.id === step.section
                ? "demo-script-section is-active"
                : "demo-script-section"
            }
          >
            <h4>{section.title}</h4>
            {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
            {section.bullets ? (
              <ul>
                {section.bullets.map((text) => <li key={text}>{text}</li>)}
              </ul>
            ) : null}
          </section>
        ))}
      </aside>

      {slide ? (
        <div className={slide.diagram ? "demo-slide is-diagram" : "demo-slide"} role="region" aria-label={slide.title} key={slide.id}>
          <div className="demo-slide-card">
            <span className="demo-slide-kicker">{slide.kicker}</span>
            <h2 className="demo-slide-title">{slide.title}</h2>
            {slide.diagram ? (
              <ArchitectureDiagram />
            ) : (
              <ul className={slide.columns ? "demo-slide-list is-columns" : "demo-slide-list"}>
                {slide.bullets.map((text, i) => (
                  <li key={text} style={{ animationDelay: `${450 + i * 380}ms` }}>
                    {text}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : null}

      {slide && countdown ? (
        <div className="demo-countdown" aria-live="polite">
          <strong key={countdown}>{countdown}</strong>
          <span>Next slide in</span>
        </div>
      ) : null}

      {popupVisible ? (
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
                  onClick={() => setPopupVisible(false)}
                >
                  Done
                </button>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
