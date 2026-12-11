import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { HttpError } from "@/shared/api/http"
import { Button } from "@/shared/ui/button"
import { Field, SelectField } from "@/shared/ui/Field"
import { useCreateBook } from "../api/mutations"
import {
  BookInputSchema,
  GENRES,
  GENRE_LABELS,
  type Book,
  type BookInput,
} from "../api/schemas"

export function BookForm({ onCreated }: { onCreated: (book: Book) => void }) {
  const createBook = useCreateBook()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<BookInput>({
    resolver: zodResolver(BookInputSchema),
    defaultValues: { genre: "roman" },
  })

  async function onSubmit(input: BookInput) {
    try {
      const book = await createBook.mutateAsync(input)
      onCreated(book)
    } catch (error) {
      if (error instanceof HttpError && error.code === "isbn_taken") {
        setError("isbn", { message: "Cet ISBN est déjà au catalogue" })
      } else {
        setError("root", { message: "L'enregistrement a échoué, réessayez." })
      }
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-3">
      <Field label="Titre" error={errors.title?.message} {...register("title")} />
      <Field label="Auteur" error={errors.author?.message} {...register("author")} />
      <Field
        label="ISBN"
        inputMode="numeric"
        error={errors.isbn?.message}
        {...register("isbn")}
      />
      <Field
        label="Année"
        type="number"
        error={errors.year?.message}
        {...register("year", { valueAsNumber: true })}
      />
      <SelectField label="Genre" error={errors.genre?.message} {...register("genre")}>
        {GENRES.map((genre) => (
          <option key={genre} value={genre}>
            {GENRE_LABELS[genre]}
          </option>
        ))}
      </SelectField>
      {errors.root && (
        <p role="alert" className="text-sm text-destructive">
          {errors.root.message}
        </p>
      )}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Enregistrement…" : "Ajouter"}
      </Button>
    </form>
  )
}
