import { positionWeights } from "./chiso";

export type Stats = Record<string, number>;

export function calculateOVR(
  position: keyof typeof positionWeights,
  stats: Stats
): number {
  const weights = positionWeights[position];
  let total = 0;
  let totalWeight = 0;

  for (const key in weights) {
    const stat = stats[key] ?? 0;
    const weight = weights[key as keyof typeof weights];
    total += stat * weight;
    totalWeight += weight;
  }

  const ovr = total / totalWeight;
  return Math.round(ovr * 100) / 100;
}
