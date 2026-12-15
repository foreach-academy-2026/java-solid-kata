import type { DiscountPolicy } from "./DiscountPolicy.js";

/** Clients standard, et comportement par défaut pour un type de client inconnu. */
export class NoDiscount implements DiscountPolicy {
  apply(amount: number): number {
    return 0.0;
  }
}
