// solana-research-formula: a practical daily AI workflow for Solana research and alerting.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const formula =
  'Daily 07:00 UTC: pull SOL/perp prices and funding (Pyth, Binance), DEX volume and whale transfers over $250k (Helius, Birdeye), liquidations (Coinglass), X/GitHub sentiment. Score each signal 0-3 against its 30-day median; alert only if the total is 6+, or price moves over 4%/1h on volume over 2x median. Route a Telegram digest at 07:15 and instant alerts at 8+, dedupe the same token for 6h, cap 3 instant alerts/day. The LLM writes thesis and invalidation, never trades. On API failure: retry 3x with backoff, mark the source stale, and send "data degraded" instead of guessing.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${formula}\n`, 'utf8');
console.log(`solana-research-formula: entry.txt written (${formula.length}/600 characters)`);
