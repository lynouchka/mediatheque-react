import { describe, expect, test } from "vitest"
import { addDays, daysUntil, formatDate, formatDueIn, toIsoDate } from "./format"

const today = new Date(2026, 10, 25, 14, 0) // 25 novembre 2026, 14 h

describe("format", () => {
  test("formatDate", () => {
    expect(formatDate("2026-12-09")).toBe("9 décembre 2026")
  })
  test("daysUntil", () => {
    expect(daysUntil("2026-12-09", today)).toBe(14)
    expect(daysUntil("2026-11-20", today)).toBe(-5)
  })
  test("formatDueIn", () => {
    expect(formatDueIn("2026-11-26", today)).toBe("demain")
    expect(formatDueIn("2026-12-09", today)).toBe("dans 14 jours")
    expect(formatDueIn("2026-11-22", today)).toBe("il y a 3 jours")
  })
  test("addDays ne modifie pas sa date", () => {
    const start = new Date(2026, 11, 9)
    const result = addDays(start, 21)
    expect(toIsoDate(result)).toBe("2026-12-30")
    expect(toIsoDate(start)).toBe("2026-12-09")
    expect(result).not.toBe(start)
  })
  test("toIsoDate à 0 h 30 reste le même jour local", () => {
    expect(toIsoDate(new Date(2026, 0, 1, 0, 30))).toBe("2026-01-01")
  })
})
