<?php

declare(strict_types=1);

namespace Kata\Isp;

class PhotoCopier implements Printer, Scanner
{
    public function print(string $content): string
    {
        return 'printing: ' . $content;
    }

    public function scan(string $content): string
    {
        return 'scanning: ' . $content;
    }
}
