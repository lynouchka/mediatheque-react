import { useSuspenseQuery } from "@tanstack/react-query"
import { Link, useParams } from "react-router"
import { HttpError } from "@/shared/api/http"
import { formatDueIn } from "@/shared/lib/format"
import { useAuthStore } from "@/features/auth"
import { Button } from "@/shared/ui/button"
import { useBorrowBook } from "../api/mutations"
import { bookQueries } from "../api/queries"
import { Availability } from "../components/Availability"
import { GenreBadge } from "../components/GenreBadge"

const BORROW_ERRORS: Record<string, string> = {
  already_borrowed: "Quelqu'un vient d'emprunter ce livre.",
  loan_limit: "Vous avez déjà 3 emprunts : rendez un livre d'abord.",
}

export function BookPage() {
  const { bookId = "" } = useParams()
  const { data: book } = useSuspenseQuery(bookQueries.detail(bookId))
  const user = useAuthStore((state) => state.user)
  const borrow = useBorrowBook()

  const errorMessage =
    borrow.error &&
    ((borrow.error instanceof HttpError && borrow.error.code && BORROW_ERRORS[borrow.error.code]) ||
      "L'emprunt a échoué, réessayez.")

  return (
    <article className="grid gap-3">
      <Link to="/catalogue" className="underline">
        &lt;- Retour au catalogue
      </Link>
      <h1 className="text-2xl font-semibold">{book.title}</h1>
      <div>
        <GenreBadge genre={book.genre} />
      </div>
      <p>
        {book.author}, {book.year}
      </p>
      <Availability book={book} />

      {book.borrowedBy === null ? (
        user ? (
          <Button
            className="w-fit"
            disabled={borrow.isPending}
            onClick={() => borrow.mutate({ id: book.id, userId: user.id })}
          >
            {borrow.isPending ? "Emprunt…" : "Emprunter"}
          </Button>
        ) : (
          <Link
            to={`/login?redirect=${encodeURIComponent(`/catalogue/${book.id}`)}`}
            className="underline"
          >
            Se connecter pour emprunter
          </Link>
        )
      ) : (
        user?.id === book.borrowedBy &&
        book.dueDate && (
          <p>Vous avez emprunté ce livre : à rendre {formatDueIn(book.dueDate)}.</p>
        )
      )}
      {errorMessage && (
        <p role="alert" className="text-destructive">
          {errorMessage}
        </p>
      )}
    </article>
  )
}
