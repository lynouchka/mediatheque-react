import { Link } from "react-router"
import { cn } from "cn"
import { GenreBadge, type Book } from "@/features/books"
import { Button } from "@/shared/ui/button"
import { daysUntil, formatDate, formatDueIn } from "@/shared/lib/format"

export function LoanRow({
  book,
  onReturn,
}: {
  book: Book
  onReturn: (id: string) => void
}) {
  const dueDate = book.dueDate
  const late = dueDate !== null && daysUntil(dueDate) < 0
  return (
    <li className="flex flex-wrap items-center gap-3 rounded-xl border p-3">
      <Link to={`/catalogue/${book.id}`} className="font-medium underline">
        {book.title}
      </Link>
      <GenreBadge genre={book.genre} />
      {dueDate && (
        <span className={cn("text-sm", late && "text-red-600")}>
          {late ? "En retard : " : "À rendre "}
          {formatDueIn(dueDate)} ({formatDate(dueDate)})
        </span>
      )}
      <Button variant="outline" size="sm" className="ml-auto" onClick={() => onReturn(book.id)}>
        Rendre
      </Button>
    </li>
  )
}
