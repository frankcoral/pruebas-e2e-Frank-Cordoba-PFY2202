import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import TarjetaDestino from "./TarjetaDestino";

const destino = {
  id: "dest-1",
  nombre: "San Pedro de Atacama",
  pais: "Chile",
  descripcion: "Explora los paisajes del desierto.",
  actividades: ["Valle de la Luna", "Géiseres del Tatio"],
};

describe("TarjetaDestino", () => {
  test("muestra la información y las actividades del destino", () => {
    render(
      <MemoryRouter>
        <TarjetaDestino destino={destino} />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: "San Pedro de Atacama" }),
    ).toBeInTheDocument();

    expect(screen.getByText("Chile")).toBeInTheDocument();
    expect(screen.getByText(destino.descripcion)).toBeInTheDocument();
    expect(screen.getByText("Valle de la Luna")).toBeInTheDocument();
    expect(screen.getByText("Géiseres del Tatio")).toBeInTheDocument();
  });

  test("permite navegar al detalle del destino", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={["/destinos"]}>
        <Routes>
          <Route
            path="/destinos"
            element={<TarjetaDestino destino={destino} />}
          />
          <Route path="/destinos/:id" element={<h1>Detalle del destino</h1>} />
        </Routes>
      </MemoryRouter>,
    );

    const enlace = screen.getByRole("link", {
      name: "Ver vuelos y hoteles",
    });

    expect(enlace).toHaveAttribute("href", "/destinos/dest-1");

    await user.click(enlace);

    expect(
      screen.getByRole("heading", { name: "Detalle del destino" }),
    ).toBeInTheDocument();
  });
});
