import type { DiscountPolicy } from "./DiscountPolicy.js";

/** Client premium : 10 % de remise. */
export class PremiumDiscount implements DiscountPolicy {
  apply(amount: number): number {
    return amount * 0.1;
  }
}
