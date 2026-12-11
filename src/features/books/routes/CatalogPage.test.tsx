import { screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { http, HttpResponse } from "@/test/handlers"
import { renderApp } from "@/test/render-app"
import { server } from "@/test/server"

test("affiche le catalogue", async () => {
  renderApp("/catalogue")
  expect(await screen.findByRole("heading", { name: "Dune" })).toBeInTheDocument()
  expect(await screen.findByText("4 livres")).toBeInTheDocument()
})

test("filtre par genre et écrit le filtre dans l'URL", async () => {
  const { user, router } = renderApp("/catalogue")
  await screen.findByRole("heading", { name: "Dune" })
  await user.selectOptions(screen.getByLabelText("Genre"), "sf")
  expect(await screen.findByText("2 livres")).toBeInTheDocument()
  expect(screen.queryByRole("heading", { name: "Le Petit Prince" })).not.toBeInTheDocument()
  expect(router.state.location.search).toBe("?genre=sf")
})

test("relit le filtre depuis l'URL", async () => {
  renderApp("/catalogue?genre=jeunesse")
  expect(await screen.findByRole("heading", { name: "Le Petit Prince" })).toBeInTheDocument()
  expect(screen.getByLabelText("Genre")).toHaveValue("jeunesse")
  expect(screen.queryByRole("heading", { name: "Dune" })).not.toBeInTheDocument()
})

test("erreur 500", async () => {
  server.use(http.get("*/api/books", () => HttpResponse.json({}, { status: 500 })))
  renderApp("/catalogue")
  expect(await screen.findByRole("alert")).toHaveTextContent("Impossible de charger le catalogue.")
})

test("fiche inexistante (404)", async () => {
  renderApp("/catalogue/999")
  expect(await screen.findByRole("heading", { name: "Page introuvable" })).toBeInTheDocument()
  expect(screen.getByText("Ce livre n'existe pas.")).toBeInTheDocument()
})
