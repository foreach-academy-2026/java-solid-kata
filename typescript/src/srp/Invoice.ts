/**
 * Données et comportement métier d'une facture uniquement.
 * La persistance et l'envoi sont délégués à d'autres classes.
 */
export class Invoice {
  constructor(
    readonly customer: string,
    readonly amount: number,
  ) {}

  summary(): string {
    return `${this.customer} owes ${this.amount}`;
  }
}
