<?php

declare(strict_types=1);

namespace Kata\Isp;

interface Scanner
{
    public function scan(string $content): string;
}
