import type { DiscountPolicy } from "./DiscountPolicy.js";

/** Client standard (et comportement par défaut) : aucune remise. */
export class StandardDiscount implements DiscountPolicy {
  apply(amount: number): number {
    return 0.0;
  }
}
