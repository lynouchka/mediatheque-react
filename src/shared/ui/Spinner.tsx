export function Spinner({ label = "Chargement…" }: { label?: string }) {
  return (
    <p role="status" className="p-4 text-muted-foreground">
      {label}
    </p>
  )
}
