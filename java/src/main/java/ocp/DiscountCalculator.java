package ocp;

public class DiscountCalculator {

    public double computeDiscount(DiscountPolicy policy, double amount) {
        return policy.apply(amount);
    }
}
