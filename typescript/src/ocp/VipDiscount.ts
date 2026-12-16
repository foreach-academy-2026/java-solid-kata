import type { DiscountPolicy } from "./DiscountPolicy.js";

/** Client VIP : 20 % de remise. */
export class VipDiscount implements DiscountPolicy {
  apply(amount: number): number {
    return amount * 0.2;
  }
}
