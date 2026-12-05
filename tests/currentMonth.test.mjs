import assert from "node:assert/strict";
import test from "node:test";
import { getCurrentMonth } from "../src/utils/currentMonth.js";

test("formats the current month as YYYY-MM", () => {
    assert.equal(getCurrentMonth(new Date(2026, 2, 4, 12)), "2026-03");
});

test("pads single digit months with a leading zero", () => {
    assert.equal(getCurrentMonth(new Date(2026, 0, 1, 12)), "2026-01");
    assert.equal(getCurrentMonth(new Date(2026, 8, 1, 12)), "2026-09");
});

test("preserves year boundaries", () => {
    assert.equal(getCurrentMonth(new Date(2025, 11, 31, 12)), "2025-12");
    assert.equal(getCurrentMonth(new Date(2026, 0, 1, 12)), "2026-01");
});

test("uses the local calendar month, matching moment()", () => {
    const localDate = new Date(2026, 2, 1, 0, 30);
    assert.equal(getCurrentMonth(localDate), "2026-03");
});
