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
};

/**
 * Intro slides shown in the main app area before the interactive demo (?demo=1).
 */
export const DEMO_SLIDES: DemoSlide[] = [
  {
    id: "slide-1",
    kicker: "Portfolio project · DeFi suite",
    title: "What Cascade is",
    bullets: [
      "Four repos, one suite: stablecoin → lending → vault → dApp",
      "Built by Diego Cascavita",
      "Deployed on Sepolia · recorded live on local Anvil",
      "Real contracts, real transactions",
    ],
  },
  {
    id: "slide-2",
    kicker: "Under the hood",
    title: "Architecture highlights",
    bullets: [
      "Stablecoin engine: over-collateralized DSC with liquidations",
      "Lending pool: supply, collateral, borrow, repay",
      "Dual oracle: Chainlink primary + secondary feed",
      "ERC-4626 vault with an IdleStrategy",
      "Next.js dApp on wagmi + viem",
    ],
  },
  {
    id: "slide-3",
    kicker: "Core ideas",
    title: "Key DeFi concepts",
    bullets: [
      "Over-collateralization: debt is always backed by more value",
      "Health factor: safe above 1.0, liquidatable below",
      "Liquidations: cover debt, earn a 5% collateral bonus",
      "Share price: vault shares track the assets behind them",
    ],
  },
  {
    id: "slide-4",
    kicker: "Up next",
    title: "What you will see in this demo",
    columns: true,
    bullets: [
      "1 · Connect wallet",
      "2 · Mint test tokens",
      "3 · Supply liquidity",
      "4 · Post collateral",
      "5 · Borrow and watch HF",
      "6 · Liquidation panel",
      "7 · Vault deposit",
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
    title: "Intro 1 · What Cascade is",
    paragraphs: [
      "Hi, I'm Diego Cascavita. This is Cascade: a four-repository DeFi suite with a stablecoin, a lending pool, an ERC-4626 vault and a dApp on top.",
      "It is deployed on Sepolia, and I'm recording it on a local Anvil chain with the same contracts.",
    ],
  },
  {
    id: "slide-2",
    title: "Intro 2 · Architecture",
    paragraphs: [
      "Under the hood there is an over-collateralized stablecoin engine and a lending pool priced by a dual oracle: Chainlink as primary, plus a secondary feed.",
      "On top sit an ERC-4626 vault with an IdleStrategy, and a Next.js dApp built on wagmi and viem.",
    ],
  },
  {
    id: "slide-3",
    title: "Intro 3 · Key DeFi concepts",
    paragraphs: [
      "Four ideas drive the protocol. Over-collateralization: debt is always backed by more value.",
      "The health factor: safe above one, liquidatable below. Liquidations: a liquidator covers debt and earns a five percent bonus. And share price: vault shares track the assets behind them.",
    ],
  },
  {
    id: "slide-4",
    title: "Intro 4 · The plan",
    paragraphs: [
      "Here is what you will see: connect a wallet, mint test tokens, supply liquidity, post collateral, borrow and watch the health factor, open the liquidation panel, deposit into the vault, and finish with a short summary.",
      "Everything from here is live.",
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
