import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { useDestinos } from "../hooks/useDestinos";
import Destinos from "./Destinos";

jest.mock("../hooks/useDestinos", () => ({
  useDestinos: jest.fn(),
}));

const destinoEjemplo = {
  id: "dest-1",
  nombre: "San Pedro de Atacama",
  pais: "Chile",
  descripcion: "Explora los paisajes del desierto.",
  actividades: ["Valle de la Luna", "Géiseres del Tatio"],
};

function mostrarDestinos() {
  return render(
    <MemoryRouter>
      <Destinos />
    </MemoryRouter>,
  );
}

describe("Página Destinos", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("muestra un mensaje mientras carga los destinos", () => {
    useDestinos.mockReturnValue({
      destinos: [],
      estado: "cargando",
      error: "",
      reintentar: jest.fn(),
    });

    mostrarDestinos();

    expect(screen.getByRole("status")).toHaveTextContent(
      "Cargando destinos disponibles...",
    );
  });

  test("muestra errores y permite reintentar", async () => {
    const reintentar = jest.fn();
    const user = userEvent.setup();

    useDestinos.mockReturnValue({
      destinos: [],
      estado: "error",
      error: "No se pudieron cargar los destinos.",
      reintentar,
    });

    mostrarDestinos();

    expect(screen.getByRole("alert")).toHaveTextContent(
      "No se pudieron cargar los destinos.",
    );

    await user.click(
      screen.getByRole("button", { name: "Reintentar consulta" }),
    );

    expect(reintentar).toHaveBeenCalledTimes(1);
  });

  test("muestra un mensaje cuando no existen destinos", () => {
    useDestinos.mockReturnValue({
      destinos: [],
      estado: "listo",
      error: "",
      reintentar: jest.fn(),
    });

    mostrarDestinos();

    expect(
      screen.getByText("No hay destinos disponibles por el momento."),
    ).toBeInTheDocument();
  });

  test("muestra los destinos obtenidos y su navegación", () => {
    useDestinos.mockReturnValue({
      destinos: [destinoEjemplo],
      estado: "listo",
      error: "",
      reintentar: jest.fn(),
    });

    mostrarDestinos();

    expect(screen.getByText("1 destinos disponibles")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "San Pedro de Atacama" }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "Ver vuelos y hoteles" }),
    ).toHaveAttribute("href", "/destinos/dest-1");
  });
});
