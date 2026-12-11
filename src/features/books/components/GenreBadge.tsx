import { cn } from "cn"
import { GENRE_LABELS, type Genre } from "../api/schemas"

const GENRE_COLORS = {
  roman: "bg-amber-100 text-amber-900",
  policier: "bg-slate-200 text-slate-900",
  sf: "bg-sky-100 text-sky-900",
  fantasy: "bg-purple-100 text-purple-900",
  bd: "bg-pink-100 text-pink-900",
  jeunesse: "bg-emerald-100 text-emerald-900",
  essai: "bg-stone-200 text-stone-900",
} satisfies Record<Genre, string>

export function GenreBadge({ genre }: { genre: Genre }) {
  return (
    <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", GENRE_COLORS[genre])}>
      {GENRE_LABELS[genre]}
    </span>
  )
}
