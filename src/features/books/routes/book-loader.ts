import type { QueryClient } from "@tanstack/react-query"
import { data, type LoaderFunctionArgs } from "react-router"
import { HttpError } from "@/shared/api/http"
import { bookQueries } from "../api/queries"

export const bookLoader =
  (queryClient: QueryClient) =>
  async ({ params }: LoaderFunctionArgs) => {
    const id = params.bookId
    if (!id) throw data("Ce livre n'existe pas.", { status: 404 })
    try {
      await queryClient.ensureQueryData(bookQueries.detail(id))
    } catch (error) {
      if (error instanceof HttpError && error.status === 404) {
        throw data("Ce livre n'existe pas.", { status: 404 })
      }
      throw error
    }
    return null // la donnée est dans le cache de TanStack Query
  }
