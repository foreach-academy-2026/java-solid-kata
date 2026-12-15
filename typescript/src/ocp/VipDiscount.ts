import type { DiscountPolicy } from "./DiscountPolicy.js";

export class VipDiscount implements DiscountPolicy {
  apply(amount: number): number {
    return amount * 0.2;
  }
}
