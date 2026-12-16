/** Abstraction dont dépend la politique de haut niveau. */
export interface MessageSender {
  send(message: string): string;
}
