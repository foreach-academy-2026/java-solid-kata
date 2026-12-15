package ocp;

public class DiscountCalculator {

    public double computeDiscount(DiscountPolicy policy, double amount) {
        if (policy == null) return 0.0;
        return policy.apply(amount);
    }
}
