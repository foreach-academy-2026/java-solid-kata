// Stratégie de réduction supplémentaire pour les clients VIP : 20 %.
import type { DiscountPolicy } from "./DiscountPolicy.js";

export class VipDiscount implements DiscountPolicy {
  apply(amount: number): number {
    return amount * 0.2;
  }
}
