import { describe, it, expect } from "vitest";
import { pickResponse } from "./witty";

const pool = ["a", "b", "c"];

describe("pickResponse", () => {
  it("returns the item at the rolled index", () => {
    expect(pickResponse(pool, null, () => 0)).toEqual({ index: 0, text: "a" });
    expect(pickResponse(pool, null, () => 0.99)).toEqual({ index: 2, text: "c" });
  });
  it("never repeats the last index back-to-back", () => {
    expect(pickResponse(pool, 1, () => 0.5).index).not.toBe(1); // 0.5 rolls index 1 → shifted
  });
  it("allows repeat when the pool has a single item", () => {
    expect(pickResponse(["only"], 0, () => 0)).toEqual({ index: 0, text: "only" });
  });
  it("throws on an empty pool", () => {
    expect(() => pickResponse([], null)).toThrow();
  });
});
