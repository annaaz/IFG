import { MUTATION_FAILURE_RATE } from "@/lib/constants";

export function shouldSimulateFailure(
  random: () => number = Math.random,
  rate: number = MUTATION_FAILURE_RATE,
): boolean {
  return random() < rate;
}

export function isWriteMethod(method: string): boolean {
  const normalized = method.toUpperCase();
  return normalized === "PUT" || normalized === "PATCH" || normalized === "DELETE";
}
