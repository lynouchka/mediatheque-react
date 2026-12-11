import { readFileSync } from "node:fs"
import { z } from "zod"
import { BookSchema } from "../src/features/books/api/schemas.ts"

const file = process.argv[2] ?? "db.json"
const db: unknown = JSON.parse(readFileSync(file, "utf8"))
const books =
  typeof db === "object" && db !== null && "books" in db && Array.isArray(db.books)
    ? (db.books as unknown[])
    : []

let valid = 0
let refused = 0
for (const book of books) {
  const result = BookSchema.safeParse(book)
  if (result.success) {
    valid++
  } else {
    refused++
    const id =
      typeof book === "object" && book !== null && "id" in book ? String(book.id) : "?"
    console.log(`Livre n°${id} refusé :\n${z.prettifyError(result.error)}\n`)
  }
}
console.log(`${file} : ${valid} livres valides, ${refused} refusés`)
process.exitCode = refused > 0 ? 1 : 0
