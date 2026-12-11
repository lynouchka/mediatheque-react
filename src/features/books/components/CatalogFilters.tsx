import { GENRES, GENRE_LABELS } from "../api/schemas"
import type { CatalogSearch } from "../search"

type Changes = Partial<Record<keyof CatalogSearch, string>>

const CONTROL = "rounded-lg border bg-background px-3 py-1.5 text-sm"

export function CatalogFilters({
  search,
  onChange,
}: {
  search: CatalogSearch
  onChange: (changes: Changes, options?: { replace?: boolean }) => void
}) {
  return (
    <div className="flex flex-wrap gap-4">
      <label className="grid gap-1 text-sm font-medium">
        Titre
        <input
          type="search"
          className={CONTROL}
          value={search.q}
          onChange={(event) =>
            onChange({ q: event.target.value, page: "1" }, { replace: true })
          }
        />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Genre
        <select
          className={CONTROL}
          value={search.genre}
          onChange={(event) => onChange({ genre: event.target.value, page: "1" })}
        >
          <option value="tous">Tous les genres</option>
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {GENRE_LABELS[genre]}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Tri
        <select
          className={CONTROL}
          value={search.sort}
          onChange={(event) => onChange({ sort: event.target.value, page: "1" })}
        >
          <option value="title">Titre (A → Z)</option>
          <option value="-year">Plus récents</option>
        </select>
      </label>
    </div>
  )
}
