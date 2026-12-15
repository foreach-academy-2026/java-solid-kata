// Stratégie de réduction supplémentaire pour les clients STANDARD : aucune réduction.
import type { DiscountPolicy } from "./DiscountPolicy.js";

export class StandardDiscount implements DiscountPolicy {
  apply(amount: number): number {
    return 0.0;
  }
}
