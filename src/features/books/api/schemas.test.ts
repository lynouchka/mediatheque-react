import { z } from "zod"
import { describe, expect, test } from "vitest"
import { BookInputSchema, isValidIsbn13 } from "./schemas"

describe("isValidIsbn13", () => {
  test("accepte un ISBN valide", () => expect(isValidIsbn13("9782253063339")).toBe(true))
  test("refuse une mauvaise clé", () => expect(isValidIsbn13("9782253063338")).toBe(false))
  test("refuse une longueur incorrecte", () => expect(isValidIsbn13("123")).toBe(false))
})

describe("BookInputSchema", () => {
  test("messages en français", () => {
    const result = BookInputSchema.safeParse({ isbn: "", title: " ", author: "", genre: "x" })
    expect(result.success).toBe(false)
    if (result.success) return
    const { fieldErrors } = z.flattenError(result.error)
    expect(fieldErrors.isbn).toContain("L'ISBN compte 13 chiffres")
    expect(fieldErrors.title).toEqual(["Titre obligatoire"])
    expect(fieldErrors.author).toEqual(["Auteur obligatoire"])
    expect(fieldErrors.genre).toEqual(["Genre inconnu"])
    expect(fieldErrors.year).toEqual(["Année obligatoire"])
  })
  test("clé de contrôle invalide", () => {
    const result = BookInputSchema.safeParse({
      isbn: "9782253063338", title: "a", author: "b", genre: "roman", year: 1991,
    })
    expect(result.success ? [] : z.flattenError(result.error).fieldErrors.isbn).toEqual([
      "Clé de contrôle invalide",
    ])
  })
})
