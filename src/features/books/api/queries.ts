import { keepPreviousData, queryOptions } from "@tanstack/react-query"
import { fetchBook, fetchBooks, fetchBorrowedBy, type BookFilters } from "./books"

export const bookQueries = {
  all: () => ["books"] as const,
  list: (filters: BookFilters) =>
    queryOptions({
      queryKey: [...bookQueries.all(), "list", filters],
      queryFn: () => fetchBooks(filters),
      placeholderData: keepPreviousData,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: [...bookQueries.all(), "detail", id],
      queryFn: () => fetchBook(id),
    }),
  borrowedBy: (userId: string) =>
    queryOptions({
      queryKey: [...bookQueries.all(), "borrowedBy", userId],
      queryFn: () => fetchBorrowedBy(userId),
    }),
}
