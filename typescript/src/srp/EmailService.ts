import type { Invoice } from "./Invoice.js";

/** Responsabilité unique : envoyer une facture par email. */
export class EmailService {
  send(invoice: Invoice, to: string): void {
    console.log(`Email to ${to}: ${invoice.summary()}`);
  }
}
