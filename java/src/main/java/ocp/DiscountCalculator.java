package ocp;

public class DiscountCalculator {

    private static final DiscountPolicy DEFAULT_POLICY = new StandardDiscount();

    public double computeDiscount(DiscountPolicy policy, double amount) {
        DiscountPolicy effectivePolicy = (policy != null) ? policy : DEFAULT_POLICY;
        return effectivePolicy.apply(amount);
    }
}
