import { z } from "zod"
import { http } from "@/shared/api/http"
import { addDays, toIsoDate } from "@/shared/lib/format"
import {
  BookPageSchema,
  BookSchema,
  type Book,
  type BookInput,
  type Genre,
  type Sort,
} from "./schemas"

export type BookFilters = {
  q: string
  genre: Genre | "tous"
  sort: Sort
  page: number
}

export function fetchBooks({ q, genre, sort, page }: BookFilters) {
  const params = new URLSearchParams({
    _page: String(page),
    _per_page: import.meta.env.VITE_PAGE_SIZE,
    _sort: sort,
  })
  if (q.trim()) params.set("title:contains", q.trim())
  if (genre !== "tous") params.set("genre", genre)
  return http(`/books?${params}`, BookPageSchema)
}

export function fetchBook(id: string) {
  return http(`/books/${encodeURIComponent(id)}`, BookSchema)
}

export function fetchBorrowedBy(userId: string) {
  const params = new URLSearchParams({ borrowedBy: userId, _sort: "dueDate" })
  return http(`/books?${params}`, z.array(BookSchema))
}

function patchBook(id: string, changes: Pick<Book, "borrowedBy" | "dueDate">) {
  return http(`/books/${encodeURIComponent(id)}`, BookSchema, {
    method: "PATCH",
    body: JSON.stringify(changes),
  })
}

export function borrowBook(id: string, userId: string) {
  return patchBook(id, {
    borrowedBy: userId,
    dueDate: toIsoDate(addDays(new Date(), 21)),
  })
}

export function returnBook(id: string) {
  return patchBook(id, { borrowedBy: null, dueDate: null })
}

export function createBook(input: BookInput) {
  return http("/books", BookSchema, { method: "POST", body: JSON.stringify(input) })
}
