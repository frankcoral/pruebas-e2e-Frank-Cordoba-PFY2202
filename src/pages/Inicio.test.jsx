
import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import Inicio from "./Inicio"

describe("Página de Inicio", () => {
  test("muestra el título principal y los tres pasos para planificar un viaje", () => {
    render(
      <MemoryRouter>
        <Inicio />
      </MemoryRouter>
    )

    expect(
      screen.getByRole("heading", {
        name: "Descubre el mundo con nuestra agencia de viajes",
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole("heading", { name: "1. Elige tu destino" })
    ).toBeInTheDocument()

    expect(
      screen.getByRole("heading", { name: "2. Compara vuelos" })
    ).toBeInTheDocument()

    expect(
      screen.getByRole("heading", { name: "3. Encuentra alojamiento" })
    ).toBeInTheDocument()
  })

  test("incluye un enlace para explorar destinos", () => {
    render(
      <MemoryRouter>
        <Inicio />
      </MemoryRouter>
    )

    expect(
      screen.getByRole("link", { name: "Explorar destinos" })
    ).toHaveAttribute("href", "/destinos")
  })
})
