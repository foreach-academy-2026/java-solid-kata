import { writeFileSync } from "node:fs";
import { Invoice } from "./Invoice.js";

export class InvoiceFileStorage {
  saveToFile(invoice: Invoice, path: string): void {
    writeFileSync(path, invoice.summary() + "\n");
  }
}
