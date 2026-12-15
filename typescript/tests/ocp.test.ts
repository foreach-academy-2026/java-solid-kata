import { describe, expect, it } from "vitest";
import { findDeclaration, hasParamTypes, loadDeclarations, methodsOf } from "./helpers/source.js";
import { DiscountCalculator } from "../src/ocp/DiscountCalculator.js";
import { StandardDiscount } from "../src/ocp/StandardDiscount.js";
import { PremiumDiscount } from "../src/ocp/PremiumDiscount.js";
import { VipDiscount } from "../src/ocp/VipDiscount.js";
import type { DiscountPolicy } from "../src/ocp/DiscountPolicy.js";

describe("OCP refactoring tests", () => {
  it("Calculator should no longer expose non-OCP method computeDiscount(string, number)", () => {
    const calculator = findDeclaration(loadDeclarations("ocp"), "DiscountCalculator");

    const hasBadMethod = methodsOf(calculator).some((m) => hasParamTypes(m, ["number"]));

    expect(hasBadMethod).toBe(false);
  });

  it("Responsibilities are extracted into dedicated classes with an apply(number) method", () => {
    const otherClasses = loadDeclarations("ocp").filter((d) => d.name !== "DiscountCalculator");

    const foundApplyMethod = otherClasses
      .flatMap(methodsOf)
      .some((method) => hasParamTypes(method, ["number"]));

    expect(foundApplyMethod).toBe(true);
  });

  it("Calculator should not rely on string-based conditions in computeDiscount", () => {
    const calculator = findDeclaration(loadDeclarations("ocp"), "DiscountCalculator");

    const hasStringBasedMethod = methodsOf(calculator).some(
      (m) => m.name === "computeDiscount" && m.params.some((p) => /\bstring\b/.test(p.type)),
    );

    expect(hasStringBasedMethod).toBe(false);
  });

  it("Discount strategies share a common contract (interface or abstract class)", () => {
    const hasCommonContract = loadDeclarations("ocp").some(
      (d) => d.kind === "interface" || d.kind === "type" || d.isAbstract,
    );

    expect(hasCommonContract).toBe(true);
  });

  // Test supplémentaire : vérifie le comportement de la stratégie STANDARD.
  it("StandardDiscount should return no discount", () => {
    expect(new StandardDiscount().apply(100)).toBe(0);
  });

  // Test supplémentaire : vérifie le comportement de la stratégie PREMIUM.
  it("PremiumDiscount should return a 10 percent discount", () => {
    expect(new PremiumDiscount().apply(100)).toBe(10);
  });

  // Test supplémentaire : vérifie le comportement de la stratégie VIP.
  it("VipDiscount should return a 20 percent discount", () => {
    expect(new VipDiscount().apply(100)).toBe(20);
  });

  // Test supplémentaire : vérifie que le calculateur délègue le calcul à la politique reçue.
  it("DiscountCalculator should delegate discount calculation to the policy", () => {
    const policy: DiscountPolicy = {
      apply: (amount: number) => amount * 0.25,
    };

    expect(new DiscountCalculator().computeDiscount(policy, 80)).toBe(20);
  });
});
