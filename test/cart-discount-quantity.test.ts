import { describe, expect, it } from "vitest";
import { total } from "../src/cart.js";

describe("total with a discount and quantity", () => {
  it("multiplies the discounted unit price by quantity", () => {
    expect(total([{ name: "book", price: 1000, quantity: 3, discountPercent: 20 }])).toBe(2400);
  });
});
