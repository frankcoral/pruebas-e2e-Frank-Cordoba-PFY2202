import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("Navegación de Horizonte Viajes", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/#/");
  });

  test("navega desde Inicio a Destinos y actualiza el menú activo", async () => {
    const user = userEvent.setup();

    render(<App />);

    const enlaceInicio = screen.getByRole("link", { name: "Inicio" });
    const enlaceDestinos = screen.getByRole("link", { name: "Destinos" });

    expect(
      screen.getByRole("heading", {
        name: "Descubre el mundo con nuestra agencia de viajes",
      }),
    ).toBeInTheDocument();

    expect(enlaceInicio).toHaveClass("activo");

    await user.click(enlaceDestinos);

    expect(
      screen.getByRole("heading", {
        name: "Descubre tu próximo destino",
      }),
    ).toBeInTheDocument();

    expect(enlaceDestinos).toHaveClass("activo");
    expect(enlaceInicio).not.toHaveClass("activo");
  });

  test("muestra la página 404 y permite regresar al inicio", async () => {
    const user = userEvent.setup();

    window.history.replaceState(null, "", "/#/ruta-inexistente");

    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: "Esta ruta no está disponible",
      }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Volver al inicio" }));

    expect(
      screen.getByRole("heading", {
        name: "Descubre el mundo con nuestra agencia de viajes",
      }),
    ).toBeInTheDocument();
  });
});
