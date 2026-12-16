<?php

declare(strict_types=1);

namespace Kata\Ocp;

interface DiscountPolicy
{
    public function apply(float $amount): float;
}
