import { describe, expect, test } from "vitest"
import { DEFAULT_PARAMS, parseCatalogSearch } from "./search"

describe("parseCatalogSearch", () => {
  test("URL vide : valeurs par défaut", () => {
    expect(parseCatalogSearch(new URLSearchParams())).toEqual({
      q: "", genre: "tous", sort: "title", page: 1,
    })
  })
  test("valeurs invalides : retour aux défauts", () => {
    const search = parseCatalogSearch(new URLSearchParams("genre=poesie&page=-3&sort=prix"))
    expect(search).toEqual({ q: "", genre: "tous", sort: "title", page: 1 })
  })
  test("la page est convertie en nombre", () => {
    expect(parseCatalogSearch(new URLSearchParams("page=2&genre=sf")).page).toBe(2)
  })
  test("DEFAULT_PARAMS en chaînes", () => {
    expect(DEFAULT_PARAMS).toEqual({ q: "", genre: "tous", sort: "title", page: "1" })
  })
})
