<?php

declare(strict_types=1);

namespace Kata\Srp;

class Invoice
{
    public function __construct(
        private readonly string $customer,
        private readonly float $amount,
    ) {
    }

    public function summary(): string
    {
        return $this->customer . ' owes ' . $this->amount;
    }
}
