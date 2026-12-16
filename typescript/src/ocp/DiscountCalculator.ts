import type { DiscountPolicy } from "./DiscountPolicy.js";
import { StandardDiscount } from "./StandardDiscount.js";

const DEFAULT_POLICY: DiscountPolicy = new StandardDiscount();

/**
 * Fermé à la modification, ouvert à l'extension :
 * pour un nouveau type de client, on crée une nouvelle DiscountPolicy
 * sans toucher à cette classe.
 */
export class DiscountCalculator {
  computeDiscount(policy: DiscountPolicy | null, amount: number): number {
    return (policy ?? DEFAULT_POLICY).apply(amount);
  }
}
