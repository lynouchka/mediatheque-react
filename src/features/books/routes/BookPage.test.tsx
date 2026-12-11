import { screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { http, HttpResponse, lea } from "@/test/handlers"
import { server } from "@/test/server"
import { renderApp } from "@/test/render-app"

test("emprunter un livre disponible", async () => {
  const { user } = renderApp("/catalogue/1", { user: { ...lea, id: "u3", name: "Tom" } })
  await user.click(await screen.findByRole("button", { name: "Emprunter" }))
  expect(await screen.findByText(/Vous avez emprunté ce livre/)).toBeInTheDocument()
})

test("limite de 3 emprunts : message traduit", async () => {
  server.use(http.patch("*/api/books/:id", () => HttpResponse.json({ error: "loan_limit" }, { status: 409 })))
  const { user } = renderApp("/catalogue/1", { user: lea })
  await user.click(await screen.findByRole("button", { name: "Emprunter" }))
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Vous avez déjà 3 emprunts : rendez un livre d'abord.",
  )
})

test("sans connexion : lien de connexion", async () => {
  renderApp("/catalogue/1")
  expect(await screen.findByRole("link", { name: "Se connecter pour emprunter" })).toBeInTheDocument()
})
