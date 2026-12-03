export type ScriptSection = {
  id: string;
  title: string;
  /** Spanish copy, written to be read aloud. */
  paragraphs?: string[];
  bullets?: string[];
};

/**
 * Narration script shown in the side column when the app runs with ?demo=1.
 * Keep in sync with docs/cascade-demo-script-es.md in the project store.
 */
export const DEMO_SCRIPT: ScriptSection[] = [
  {
    id: "intro",
    title: "Introducción · qué es Cascade",
    paragraphs: [
      "Hola, soy Diego Cascavita. Cascade es una suite DeFi completa y de nivel avanzado, desplegada en Sepolia: cuatro repositorios que se componen entre sí.",
    ],
    bullets: [
      "Stablecoin sobrecolateralizada (DSC): se acuña contra colateral, con motor de liquidación y OracleLib.",
      "Lending pool con oráculos Chainlink más un oráculo secundario (dual-oracle): supply, colateral, borrow y repay.",
      "Health factor: la métrica que dice si una posición está sana o es liquidable (por debajo de 1.0).",
      "Liquidaciones: un liquidador cubre deuda y recibe colateral con un bono del 5%.",
      "Vault ERC-4626 con shares y una IdleStrategy detrás, con fee de retiro.",
      "dApp Next.js con wagmi y viem: wallet, formularios y lecturas on-chain en vivo.",
      "Despliegue en Sepolia; hoy lo grabo sobre Anvil local con los mismos contratos.",
    ],
  },
  {
    id: "connect",
    title: "1 · Conectar wallet",
    paragraphs: [
      "Conecto la cuenta Anvil de la demo. La dApp habla con los contratos a través de wagmi; en Sepolia sería MetaMask, con la misma experiencia.",
    ],
  },
  {
    id: "mint",
    title: "2 · Mint de tokens de prueba",
    paragraphs: [
      "Acuño 100 mil DAI y 10 WETH de prueba con los botones de faucet. Esto existe solo en Anvil; en Sepolia envolveríamos ETH en WETH.",
    ],
  },
  {
    id: "supply",
    title: "3 · Supply de liquidez",
    paragraphs: [
      "Pongo 5000 DAI en el pool como proveedor de liquidez: primero approve y luego supply. Ese capital es el que otros podrán pedir prestado.",
    ],
  },
  {
    id: "collateral",
    title: "4 · Depositar colateral",
    paragraphs: [
      "Cambio a Collateral y deposito 1 WETH. El protocolo exige sobrecolateralización: el valor del WETH, leído de los oráculos, fija el techo de deuda.",
    ],
  },
  {
    id: "borrow",
    title: "5 · Borrow y health factor",
    paragraphs: [
      "Pido prestados 500 DAI. Miro el health factor: por encima de 1.0 la posición es sana; si baja el precio del colateral o sube la deuda, cae y se vuelve liquidable.",
      "Esto es el corazón del riesgo en lending: gestionar la solvencia on-chain.",
    ],
  },
  {
    id: "liquidate",
    title: "6 · Panel de liquidación",
    paragraphs: [
      "Relleno el panel con una dirección y un monto para mostrar el flujo; no ejecuto la liquidación. Si una cuenta tiene HF menor a 1, un liquidador cubre deuda y recibe WETH más un bono del 5%.",
    ],
  },
  {
    id: "vault",
    title: "7 · Depósito en el Vault ERC-4626",
    paragraphs: [
      "Acuño el activo del vault y deposito 100. A cambio recibo shares; el vault delega el capital a la IdleStrategy. Es el puente entre tener tokens y que el protocolo gestione el capital de forma composable.",
    ],
  },
  {
    id: "closing",
    title: "8 · Cierre",
    bullets: [
      "Conectamos la wallet.",
      "Hicimos mint, supply y colateral.",
      "Pedimos prestado vigilando el health factor.",
      "Vimos el flujo de liquidación.",
      "Depositamos en el vault ERC-4626.",
    ],
    paragraphs: [
      "Todo el stack, contratos Foundry, oráculos, vault y front, pensado como portafolio de smart contract y DeFi engineer. Soy Diego Cascavita. Gracias.",
    ],
  },
];
