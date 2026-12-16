<?php

declare(strict_types=1);

namespace Kata\Dip;

class NotificationService
{
    public function __construct(private readonly MessageSender $sender)
    {
    }

    public function notify(string $message): string
    {
        return $this->sender->send($message);
    }
}
