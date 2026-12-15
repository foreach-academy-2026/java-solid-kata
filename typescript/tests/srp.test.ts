import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { EmailService } from "../src/srp/EmailService.js";
import { Invoice } from "../src/srp/Invoice.js";
import { InvoiceFileStorage } from "../src/srp/InvoiceFileStorage.js";
import { hasParamTypes, loadDeclarations, methodsOf } from "./helpers/source.js";

describe("SRP refactoring tests", () => {
  it("Invoice.summary should keep the same behavior", () => {
    const invoice = new Invoice("Alice", 42.5);

    expect(invoice.summary()).toBe("Alice owes 42.5");
  });

  it("Invoice should no longer contain non-SRP methods (saveToFile, sendEmail)", () => {
    const names = Object.getOwnPropertyNames(Invoice.prototype);

    expect(names).not.toContain("saveToFile");
    expect(names).not.toContain("sendEmail");
    expect(names).not.toContain("save");
    expect(names).not.toContain("send");
  });

  it("Responsibilities are extracted into dedicated classes with proper methods and signatures", () => {
    const expectedMethods: Record<string, string[]> = {
      saveToFile: ["Invoice", "string"],
      send: ["Invoice", "string"],
    };

    const otherClasses = loadDeclarations("srp").filter((d) => d.name !== "Invoice");

    for (const [keyword, expectedParams] of Object.entries(expectedMethods)) {
      const found = otherClasses
        .flatMap(methodsOf)
        .some((method) => hasParamTypes(method, expectedParams));

      expect(found, `expected a method like ${keyword}(invoice: Invoice, x: string) outside Invoice`).toBe(true);
    }
  });

  // Tests supplémentaires ajoutés : vérification des nouvelles classes SRP
  it("InvoiceFileStorage.saveToFile should write the invoice summary to disk", () => {
    const dir = mkdtempSync(join(tmpdir(), "solid-srp-"));
    const filePath = join(dir, "invoice.txt");
    try {
      const invoice = new Invoice("Alice", 42.5);
      const storage = new InvoiceFileStorage();

      storage.saveToFile(invoice, filePath);

      expect(readFileSync(filePath, "utf8")).toBe("Alice owes 42.5\n");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  // Tests supplémentaires ajoutés : vérification des nouvelles classes SRP
  it("EmailService.send should log the expected email message", () => {
    const spy = vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      const invoice = new Invoice("Alice", 42.5);
      const emailService = new EmailService();

      emailService.send(invoice, "alice@example.com");

      expect(spy).toHaveBeenCalledWith("Email to alice@example.com: Alice owes 42.5");
    } finally {
      spy.mockRestore();
    }
  });
});
