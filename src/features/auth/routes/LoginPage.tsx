import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { useNavigate, useSearchParams } from "react-router"
import { HttpError } from "@/shared/api/http"
import { Button } from "@/shared/ui/button"
import { Field } from "@/shared/ui/Field"
import { Panel } from "@/shared/ui/Panel"
import { login } from "../api"
import { safeRedirect } from "../redirect"
import { useAuthStore } from "../store"

type LoginState = { error: string | null; email: string }

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Connexion…" : "Se connecter"}
    </Button>
  )
}

export function LoginPage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const redirect = safeRedirect(params.get("redirect"))
  const storeLogin = useAuthStore((state) => state.login)

  const [state, formAction] = useActionState<LoginState, FormData>(
    async (_previous, formData) => {
      const email = String(formData.get("email") ?? "")
      const password = String(formData.get("password") ?? "")
      try {
        const user = await login(email, password)
        storeLogin(user)
        void navigate(redirect, { replace: true })
        return { error: null, email }
      } catch (error) {
        const unauthorized = error instanceof HttpError && error.status === 401
        return {
          error: unauthorized
            ? "E-mail ou mot de passe incorrect."
            : "Connexion impossible, réessayez.",
          email,
        }
      }
    },
    { error: null, email: "" },
  )

  return (
    <Panel title="Connexion">
      <form action={formAction} className="grid max-w-sm gap-3">
        <Field
          label="E-mail"
          name="email"
          type="email"
          defaultValue={state.email}
          autoComplete="username"
          required
        />
        <Field
          label="Mot de passe"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
        {state.error && (
          <p role="alert" className="text-sm text-destructive">
            {state.error}
          </p>
        )}
        <SubmitButton />
      </form>
    </Panel>
  )
}
