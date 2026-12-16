<?php

declare(strict_types=1);

namespace Kata\Dip;

interface MessageSender
{
    public function send(string $message): string;
}
