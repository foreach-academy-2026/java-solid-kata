package ocp;

public class StandardDiscount implements DiscountPolicy {

    @Override
    public double apply(double amount) {
        return 0.0;
    }
}
