<?php

declare(strict_types=1);

namespace Kata\Ocp;

class PremiumDiscount implements DiscountPolicy
{
    public function apply(float $amount): float
    {
        return $amount * 0.10;
    }
}
