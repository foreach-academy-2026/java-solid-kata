<?php

declare(strict_types=1);

namespace Kata\Isp;

interface Fax
{
    public function fax(string $content): string;
}
