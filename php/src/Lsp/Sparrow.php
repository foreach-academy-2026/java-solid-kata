<?php

declare(strict_types=1);

namespace Kata\Lsp;

class Sparrow extends Bird implements Flyable
{
    public function fly(): string
    {
        return 'flap';
    }
}
