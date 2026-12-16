<?php

declare(strict_types=1);

namespace Kata\Isp;

interface Printer
{
    public function print(string $content): string;
}
