import { delay, http, HttpResponse } from "msw"
import type { Book } from "@/features/books/api/schemas"

export const lea = { id: "u2", email: "lea@mediatheque.fr", name: "Léa Martin", role: "member" } as const
export const admin = { id: "u1", email: "admin@mediatheque.fr", name: "Camille Admin", role: "admin" } as const
const PASSWORDS: Record<string, string> = { [lea.email]: "lea", [admin.email]: "admin" }

const INITIAL_BOOKS: Book[] = [
  { id: "1", isbn: "9782908301663", title: "Madame Bovary", author: "Gustave Flaubert", genre: "roman", year: 1857, borrowedBy: null, dueDate: null },
  { id: "11", isbn: "9782625276015", title: "Dune", author: "Frank Herbert", genre: "sf", year: 1965, borrowedBy: "u2", dueDate: "2099-12-09" },
  { id: "12", isbn: "9782895559795", title: "Fondation", author: "Isaac Asimov", genre: "sf", year: 1951, borrowedBy: "u2", dueDate: "2020-01-02" },
  { id: "25", isbn: "9782962459577", title: "Le Petit Prince", author: "Antoine de Saint-Exupéry", genre: "jeunesse", year: 1943, borrowedBy: null, dueDate: null },
]

let books: Book[] = structuredClone(INITIAL_BOOKS)
let nextId = 100

export function resetBooks() {
  books = structuredClone(INITIAL_BOOKS)
  nextId = 100
}

export const handlers = [
  http.get("*/api/books", ({ request }) => {
    const url = new URL(request.url)
    const title = url.searchParams.get("title:contains")?.toLowerCase()
    const genre = url.searchParams.get("genre")
    const borrowedBy = url.searchParams.get("borrowedBy")
    const sort = url.searchParams.get("_sort")
    let result = books.filter(
      (b) =>
        (!title || b.title.toLowerCase().includes(title)) &&
        (!genre || b.genre === genre) &&
        (!borrowedBy || b.borrowedBy === borrowedBy),
    )
    if (sort) {
      const key = sort.replace("-", "") as keyof Book
      const dir = sort.startsWith("-") ? -1 : 1
      result = result.toSorted((a, b) => String(a[key]).localeCompare(String(b[key]), "fr", { numeric: true }) * dir)
    }
    const perPage = url.searchParams.get("_per_page")
    if (!perPage) return HttpResponse.json(result)
    const page = Number(url.searchParams.get("_page") ?? 1)
    const size = Number(perPage)
    return HttpResponse.json({
      data: result.slice((page - 1) * size, page * size),
      items: result.length,
      pages: Math.max(1, Math.ceil(result.length / size)),
    })
  }),

  http.get("*/api/books/:id", ({ params }) => {
    const book = books.find((b) => b.id === params.id)
    return book ? HttpResponse.json(book) : HttpResponse.json({ error: "not_found" }, { status: 404 })
  }),

  http.post("*/api/books", async ({ request }) => {
    const body = (await request.json()) as Omit<Book, "id" | "borrowedBy" | "dueDate">
    if (books.some((b) => b.isbn === body.isbn)) {
      return HttpResponse.json({ error: "isbn_taken" }, { status: 409 })
    }
    const book: Book = { ...body, id: String(nextId++), borrowedBy: null, dueDate: null }
    books.push(book)
    return HttpResponse.json(book, { status: 201 })
  }),

  http.patch("*/api/books/:id", async ({ request, params }) => {
    const changes = (await request.json()) as Partial<Book>
    const book = books.find((b) => b.id === params.id)
    if (!book) return HttpResponse.json({ error: "not_found" }, { status: 404 })
    if (changes.borrowedBy) {
      if (book.borrowedBy) return HttpResponse.json({ error: "already_borrowed" }, { status: 409 })
      if (books.filter((b) => b.borrowedBy === changes.borrowedBy).length >= 3) {
        return HttpResponse.json({ error: "loan_limit" }, { status: 409 })
      }
    }
    Object.assign(book, changes, { id: book.id })
    return HttpResponse.json(book)
  }),

  http.post("*/api/login", async ({ request }) => {
    const { email, password } = (await request.json()) as { email: string; password: string }
    const user = [lea, admin].find((u) => u.email === email)
    return user && PASSWORDS[email] === password
      ? HttpResponse.json(user)
      : HttpResponse.json({ error: "invalid_credentials" }, { status: 401 })
  }),
]

export { delay, http, HttpResponse }
