export class Invoice {
  constructor(
    private readonly customer: string,
    private readonly amount: number,
  ) {}

  summary(): string {
    return `${this.customer} owes ${this.amount}`;
  }
}
