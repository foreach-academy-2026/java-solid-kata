<?php

declare(strict_types=1);

namespace Kata\Ocp;

class StandardDiscount implements DiscountPolicy
{
    public function apply(float $amount): float
    {
        return 0.0;
    }
}
