import type { MessageSender } from "./MessageSender.js";

/**
 * Module de haut niveau : dépend uniquement de l'abstraction MessageSender,
 * injectée par le constructeur (pas de new, pas de switch sur un canal).
 */
export class NotificationService {
  constructor(private readonly sender: MessageSender) {}

  notify(message: string): string {
    return this.sender.send(message);
  }
}
