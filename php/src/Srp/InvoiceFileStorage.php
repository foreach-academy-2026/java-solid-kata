<?php

declare(strict_types=1);

namespace Kata\Srp;

class InvoiceFileStorage
{
    public function saveToFile(Invoice $invoice, string $path): void
    {
        if (file_put_contents($path, $invoice->summary() . PHP_EOL) === false) {
            throw new \RuntimeException("Unable to write invoice to $path");
        }
    }
}
