export type ScriptSection = {
  id: string;
  title: string;
  /** English copy, written to be read aloud. */
  paragraphs?: string[];
  bullets?: string[];
};

export type DemoSlide = {
  id: string;
  kicker: string;
  title: string;
  bullets: string[];
  /** Render bullets in two columns (long agendas). */
  columns?: boolean;
  /** Render the architecture diagram instead of bullets. */
  diagram?: boolean;
};

/**
 * Intro slides shown in the main app area before the interactive demo (?demo=1).
 */
export const DEMO_SLIDES: DemoSlide[] = [
  {
    id: "slide-1",
    kicker: "Portfolio project · by Diego Cascavita",
    title: "Cascade: an end-to-end DeFi protocol suite",
    bullets: [
      "The problem: borrow against crypto collateral, with safe prices and composable yield",
      "Four repos, one suite: stablecoin → lending → vault → dApp",
      "Foundry contracts · Chainlink oracles · Next.js + wagmi + viem",
      "Deployed on Sepolia · recorded today on local Anvil",
    ],
  },
  {
    id: "slide-2",
    kicker: "User-facing features",
    title: "What the application does",
    columns: true,
    bullets: [
      "Supply liquidity: earn as a lender, withdraw what is unborrowed",
      "Post collateral: WETH priced by the dual oracle",
      "Borrow and repay DAI against that collateral",
      "Health factor: live risk monitor, liquidatable below 1.0",
      "Liquidations: cover debt, receive WETH + 5% bonus",
      "ERC-4626 vault: deposit assets, receive shares (or permit deposit)",
      "Stablecoin repo: mint and redeem DSC through DSCEngine",
    ],
  },
  {
    id: "slide-3",
    kicker: "How the pieces fit",
    title: "Architecture",
    diagram: true,
    bullets: [],
  },
  {
    id: "slide-4",
    kicker: "Protocol depth",
    title: "Advanced concepts covered",
    columns: true,
    bullets: [
      "Over-collateralization: 80% liquidation threshold (~125% CR)",
      "Health factor = collateral × threshold ÷ debt",
      "Liquidation bonus: 5% extra collateral to the liquidator",
      "Dual-oracle checks: staleness and ≤1% deviation",
      "ERC-4626 share accounting + virtual-share offset (inflation defense)",
      "EIP-2612 permit: deposit with a single signature",
      "Foundry unit, fuzz, invariant and fork tests",
      "Sepolia deploys with Etherscan-verified source",
    ],
  },
  {
    id: "slide-5",
    kicker: "Built to be reviewed",
    title: "Security and engineering highlights",
    columns: true,
    bullets: [
      "ReentrancyGuard on every pool entry point",
      "State updated before token transfers (CEI) + SafeERC20",
      "Stale-price circuit breaker on both oracle feeds",
      "Ownable vault admin; withdrawal fee capped at 0.5%",
      "Fuzz and invariant suites in both Solidity repos",
      "GitHub Actions: forge build and test, dApp lint, build and Playwright smoke",
    ],
  },
  {
    id: "slide-6",
    kicker: "Up next · live on Anvil",
    title: "What you will see in this demo",
    columns: true,
    bullets: [
      "1 · Connect wallet",
      "2 · Mint test tokens",
      "3 · Supply liquidity",
      "4 · Post collateral",
      "5 · Borrow and watch the health factor",
      "6 · Liquidation panel",
      "7 · ERC-4626 vault deposit",
      "8 · Closing summary",
    ],
  },
];

/**
 * Narration script shown in the side column when the app runs with ?demo=1.
 * Keep in sync with docs/cascade-demo-script-es.md in the project store (content is English).
 */
export const DEMO_SCRIPT: ScriptSection[] = [
  {
    id: "slide-1",
    title: "Intro 1 · Cascade, end to end",
    paragraphs: [
      "Hi, I'm Diego Cascavita, and this is Cascade: an end-to-end DeFi protocol suite.",
      "It answers a simple question: how can people borrow against crypto collateral, with prices they can trust and capital that stays productive? The answer is four repositories: a stablecoin, a lending pool, an ERC-4626 vault and a dApp, built with Foundry, Chainlink, Next.js, wagmi and viem, and deployed on Sepolia.",
    ],
  },
  {
    id: "slide-2",
    title: "Intro 2 · What the app does",
    paragraphs: [
      "Users can supply liquidity, post collateral, borrow and repay DAI, and monitor their health factor in real time.",
      "If a position becomes unsafe, anyone can liquidate it and earn a five percent bonus. Idle assets can go into the ERC-4626 vault. And in the stablecoin repo, the DSC engine handles mint and redeem.",
    ],
  },
  {
    id: "slide-3",
    title: "Intro 3 · Architecture",
    paragraphs: [
      "Here is the architecture. The Next.js dApp, using wagmi and viem, talks to the contracts on Sepolia or a local Anvil chain.",
      "The LendingPool is priced by a dual oracle: Chainlink as the primary feed and a secondary feed as a cross-check. The stablecoin engine shares the same oracle-safety pattern. The CascadeVault is an ERC-4626 vault that routes assets to an IdleStrategy, with an optional lending strategy as a future extension.",
    ],
  },
  {
    id: "slide-4",
    title: "Intro 4 · Advanced concepts",
    paragraphs: [
      "The protocol goes deep on DeFi mechanics: over-collateralization with an eighty percent liquidation threshold, the health factor math, and a five percent liquidation bonus.",
      "The dual oracle rejects stale prices and deviations above one percent. The vault handles ERC-4626 share accounting with a virtual-share offset against inflation attacks, and supports EIP-2612 permit deposits. Everything is covered by Foundry unit, fuzz, invariant and fork tests, with verified Sepolia deployments.",
    ],
  },
  {
    id: "slide-5",
    title: "Intro 5 · Security and engineering",
    paragraphs: [
      "On security: every pool entry point is reentrancy-guarded, state is updated before tokens move, and transfers use SafeERC20.",
      "Both oracle feeds have a stale-price circuit breaker, the vault admin is access-controlled with a capped withdrawal fee, and GitHub Actions run the Foundry suites plus lint, build and Playwright smoke tests for the dApp.",
    ],
  },
  {
    id: "slide-6",
    title: "Intro 6 · The plan",
    paragraphs: [
      "Now let's see it live: connect a wallet, mint test tokens, supply liquidity, post collateral, borrow and watch the health factor, open the liquidation panel, deposit into the vault, and close with a summary.",
      "Everything from here uses real transactions.",
    ],
  },
  {
    id: "connect",
    title: "1 · Connect wallet",
    paragraphs: [
      "I connect the Anvil demo account. The dApp talks to the contracts through wagmi; on Sepolia this would be MetaMask, with the same experience.",
    ],
  },
  {
    id: "mint",
    title: "2 · Mint test tokens",
    paragraphs: [
      "I mint one hundred thousand DAI and ten WETH with the faucet buttons. They exist only on Anvil; on Sepolia we would wrap ETH into WETH.",
    ],
  },
  {
    id: "supply",
    title: "3 · Supply liquidity",
    paragraphs: [
      "I put five thousand DAI into the pool as a liquidity provider: first approve, then supply. That capital is what borrowers can draw from.",
    ],
  },
  {
    id: "collateral",
    title: "4 · Post collateral",
    paragraphs: [
      "I switch to Collateral and deposit one WETH. The protocol is over-collateralized: the oracle price of that WETH sets my borrowing ceiling.",
    ],
  },
  {
    id: "borrow",
    title: "5 · Borrow and health factor",
    paragraphs: [
      "I borrow five hundred DAI and check the health factor. Above 1.0 the position is healthy; if collateral drops or debt grows, it falls and becomes liquidatable.",
      "That is the heart of lending risk: managing solvency on-chain.",
    ],
  },
  {
    id: "liquidate",
    title: "6 · Liquidation panel",
    paragraphs: [
      "I fill in the panel with a borrower address and an amount to show the flow, without sending it. If an account has a health factor below one, a liquidator covers its debt and receives WETH plus a five percent bonus.",
    ],
  },
  {
    id: "vault",
    title: "7 · ERC-4626 vault deposit",
    paragraphs: [
      "I mint the vault asset and deposit one hundred. In return I receive shares, and the vault routes the capital to the IdleStrategy. It turns idle tokens into composable, managed capital.",
    ],
  },
  {
    id: "closing",
    title: "8 · Closing summary",
    bullets: [
      "We connected the wallet.",
      "We minted, supplied and posted collateral.",
      "We borrowed while watching the health factor.",
      "We saw the liquidation flow.",
      "We deposited into the ERC-4626 vault.",
    ],
    paragraphs: [
      "The whole stack: Foundry contracts, oracles, vault and front end, built as a smart contract and DeFi engineering portfolio. I'm Diego Cascavita. Thanks for watching.",
    ],
  },
];
