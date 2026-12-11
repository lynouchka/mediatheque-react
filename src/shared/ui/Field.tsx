import { useId, type ComponentProps, type ReactNode } from "react"
import { cn } from "cn"

const CONTROL =
  "w-full rounded-lg border bg-background px-3 py-1.5 text-sm aria-invalid:border-destructive"

function Shell({
  label,
  error,
  render,
}: {
  label: string
  error?: string | undefined
  render: (props: {
    id: string
    "aria-invalid": boolean | undefined
    "aria-describedby": string | undefined
  }) => ReactNode
}) {
  const id = useId()
  const errorId = `${id}-error`
  return (
    <div className="grid gap-1">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {render({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function Field({
  label,
  error,
  className,
  ...props
}: { label: string; error?: string | undefined } & ComponentProps<"input">) {
  return (
    <Shell
      label={label}
      error={error}
      render={(a11y) => <input {...props} {...a11y} className={cn(CONTROL, className)} />}
    />
  )
}

export function SelectField({
  label,
  error,
  className,
  ...props
}: { label: string; error?: string | undefined } & ComponentProps<"select">) {
  return (
    <Shell
      label={label}
      error={error}
      render={(a11y) => <select {...props} {...a11y} className={cn(CONTROL, className)} />}
    />
  )
}
