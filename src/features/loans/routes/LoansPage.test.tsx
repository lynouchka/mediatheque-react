import { screen, within } from "@testing-library/react"
import { expect, test } from "vitest"
import { delay, http, HttpResponse } from "@/test/handlers"
import { lea } from "@/test/handlers"
import { renderApp } from "@/test/render-app"
import { server } from "@/test/server"

test("affiche les emprunts, dont celui en retard", async () => {
  renderApp("/emprunts", { user: lea })
  expect(await screen.findByText(/En retard/)).toBeInTheDocument()
  expect(screen.getByRole("link", { name: "Dune" })).toBeInTheDocument()
})

test("retour optimiste : le livre disparaît avant la réponse", async () => {
  server.use(http.patch("*/api/books/:id", async () => { await delay("infinite"); return HttpResponse.json({}) }))
  const { user } = renderApp("/emprunts", { user: lea })
  const row = (await screen.findByRole("link", { name: "Dune" })).closest("li")!
  await user.click(within(row).getByRole("button", { name: "Rendre" }))
  expect(screen.queryByRole("link", { name: "Dune" })).not.toBeInTheDocument()
  expect(screen.getByRole("link", { name: "Fondation" })).toBeInTheDocument()
})

test("échec : le livre revient", async () => {
  server.use(http.patch("*/api/books/:id", () => HttpResponse.json({}, { status: 500 })))
  const { user } = renderApp("/emprunts", { user: lea })
  const row = (await screen.findByRole("link", { name: "Dune" })).closest("li")!
  await user.click(within(row).getByRole("button", { name: "Rendre" }))
  expect(await screen.findByRole("alert")).toHaveTextContent("Le retour a échoué")
  expect(await screen.findByRole("link", { name: "Dune" })).toBeInTheDocument()
})
