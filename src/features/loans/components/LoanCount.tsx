import { useQuery } from "@tanstack/react-query"
import { bookQueries } from "@/features/books"

export function LoanCount({ userId }: { userId: string }) {
  const { data } = useQuery(bookQueries.borrowedBy(userId))
  if (!data) return null
  return (
    <span aria-label={`${data.length} emprunts`} className="rounded-full bg-primary px-2 text-xs text-primary-foreground">
      {data.length}
    </span>
  )
}
