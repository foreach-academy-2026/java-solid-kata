<?php

declare(strict_types=1);

namespace Kata\Isp;

class OldPrinter implements Printer
{
    public function print(string $content): string
    {
        return 'printing: ' . $content;
    }
}
