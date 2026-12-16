<?php

declare(strict_types=1);

namespace Kata\Ocp;

class DiscountCalculator
{
    /** A null policy (unknown customer type) means no discount. */
    public function computeDiscount(?DiscountPolicy $policy, float $amount): float
    {
        return $policy?->apply($amount) ?? 0.0;
    }
}
