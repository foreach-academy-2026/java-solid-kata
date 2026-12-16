<?php

declare(strict_types=1);

namespace Kata\Srp;

class EmailService
{
    public function send(Invoice $invoice, string $to): void
    {
        echo "Email to $to: " . $invoice->summary() . PHP_EOL;
    }
}
