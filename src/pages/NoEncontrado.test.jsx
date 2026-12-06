import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import NoEncontrado from "./NoEncontrado";

describe("Página NoEncontrado", () => {
  test("muestra el mensaje 404 y los enlaces de recuperación", () => {
    render(
      <MemoryRouter>
        <NoEncontrado />
      </MemoryRouter>,
    );

    expect(screen.getByText("Error 404")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: "Esta ruta no está disponible",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "Volver al inicio" }),
    ).toHaveAttribute("href", "/");

    expect(
      screen.getByRole("link", { name: "Explorar destinos" }),
    ).toHaveAttribute("href", "/destinos");
  });

  test("permite regresar al inicio desde una ruta inexistente", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={["/ruta-inexistente"]}>
        <Routes>
          <Route path="*" element={<NoEncontrado />} />
          <Route path="/" element={<h1>Página de inicio</h1>} />
        </Routes>
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("link", { name: "Volver al inicio" }));

    expect(
      screen.getByRole("heading", { name: "Página de inicio" }),
    ).toBeInTheDocument();
  });
});
