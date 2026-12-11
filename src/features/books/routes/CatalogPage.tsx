import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "react-router"
import { ErrorView } from "@/shared/ui/ErrorView"
import { Panel } from "@/shared/ui/Panel"
import { Spinner } from "@/shared/ui/Spinner"
import { bookQueries } from "../api/queries"
import { BookGrid } from "../components/BookGrid"
import { CatalogFilters } from "../components/CatalogFilters"
import { Pagination } from "../components/Pagination"
import { DEFAULT_PARAMS, parseCatalogSearch } from "../search"

export function CatalogPage() {
  const [params, setParams] = useSearchParams()
  const search = parseCatalogSearch(params)
  const { data, isPending, isError, isPlaceholderData, refetch } = useQuery(
    bookQueries.list(search),
  )

  function changeSearch(
    changes: Partial<Record<string, string>>,
    { replace = false }: { replace?: boolean } = {},
  ) {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        for (const [key, value] of Object.entries(changes)) {
          if (value === undefined || value === "" || value === DEFAULT_PARAMS[key]) {
            next.delete(key)
          } else {
            next.set(key, value)
          }
        }
        return next
      },
      { replace },
    )
  }

  return (
    <Panel title="Catalogue">
      <CatalogFilters search={search} onChange={changeSearch} />
      {isPending ? (
        <Spinner />
      ) : isError ? (
        <ErrorView message="Impossible de charger le catalogue." onRetry={() => void refetch()} />
      ) : (
        <>
          <p>
            {data.items} livre{data.items > 1 ? "s" : ""}
          </p>
          <div className={isPlaceholderData ? "opacity-50" : undefined}>
            <BookGrid books={data.data} />
          </div>
          <Pagination
            page={search.page}
            pages={data.pages}
            onChange={(page) => changeSearch({ page: String(page) })}
          />
        </>
      )}
    </Panel>
  )
}
