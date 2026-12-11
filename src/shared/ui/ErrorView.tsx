import { Button } from "@/shared/ui/button"

export function ErrorView({
  message,
  onRetry,
}: {
  message: string
  onRetry?: () => void
}) {
  return (
    <div role="alert" className="grid gap-2 rounded-xl border border-destructive/40 p-4">
      <p className="text-destructive">{message}</p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry} className="w-fit">
          Réessayer
        </Button>
      )}
    </div>
  )
}
