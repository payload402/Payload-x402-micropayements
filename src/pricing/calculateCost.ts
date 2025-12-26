import { PricingResult } from "../types";

export function calculateCost(payload: any): PricingResult {
  const payloadSize = JSON.stringify(payload).length;

  // Very simple pricing model (example)
  const baseCost = 5000; // lamports
  const variableCost = payloadSize * 2;

  return {
    amountLamports: baseCost + variableCost,
  };
}
