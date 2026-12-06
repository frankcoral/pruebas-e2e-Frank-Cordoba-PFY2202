import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { useQuery } from "@apollo/client/react";
import { useDestinos } from "../hooks/useDestinos";
import OpcionesViaje from "./OpcionesViaje";

jest.mock("@apollo/client/react", () => ({
  useQuery: jest.fn(),
}));

jest.mock("../hooks/useDestinos", () => ({
  useDestinos: jest.fn(),
}));

const vuelo = {
  id: "vuelo-1",
  aerolinea: "LATAM",
  origen: "Santiago",
  llegada: "Calama",
  fechaSalida: "2027-01-15T12:00:00",
  precio: 89990,
  cuposDisponibles: 5,
};

const hotel = {
  id: "hotel-1",
  nombre: "Hotel Desierto Estelar",
  ubicacion: "San Pedro de Atacama",
  fechaEntrada: "2027-01-15",
  fechaSalida: "2027-01-20",
  precioPorNoche: 95000,
  habitacionesDisponibles: 8,
};

function mostrarOpciones(destinoId = "dest-1") {
  return render(
    <MemoryRouter initialEntries={[`/destinos/${destinoId}`]}>
      <Routes>
        <Route path="/destinos/:destinoId" element={<OpcionesViaje />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("Página OpcionesViaje", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    useDestinos.mockReturnValue({
      destinos: [{ id: "dest-1", nombre: "San Pedro de Atacama" }],
    });
  });

  test("muestra el estado de carga", () => {
    useQuery.mockReturnValue({
      loading: true,
      error: null,
      data: undefined,
    });

    mostrarOpciones();

    expect(screen.getByRole("status")).toHaveTextContent(
      "Consultando vuelos y hoteles disponibles...",
    );
  });

  test("muestra los vuelos y hoteles obtenidos", () => {
    useQuery.mockReturnValue({
      loading: false,
      error: null,
      data: {
        vuelos: [vuelo],
        hoteles: [hotel],
      },
    });

    mostrarOpciones();

    expect(
      screen.getByRole("heading", {
        name: "Viaja a San Pedro de Atacama",
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("LATAM")).toBeInTheDocument();
    expect(screen.getByText("5 cupos disponibles")).toBeInTheDocument();

    expect(screen.getByText("Hotel Desierto Estelar")).toBeInTheDocument();

    expect(screen.getByText("8 habitaciones disponibles")).toBeInTheDocument();

    expect(screen.getByText(/Aeropuerto El Loa de Calama/)).toBeInTheDocument();
  });

  test("informa cuando no existen vuelos ni hoteles", () => {
    useQuery.mockReturnValue({
      loading: false,
      error: null,
      data: {
        vuelos: [],
        hoteles: [],
      },
    });

    mostrarOpciones();

    expect(
      screen.getByText("No hay vuelos para este destino."),
    ).toBeInTheDocument();

    expect(
      screen.getByText("No hay hoteles para este destino."),
    ).toBeInTheDocument();
  });

  test("muestra las opciones agotadas", () => {
    useQuery.mockReturnValue({
      loading: false,
      error: null,
      data: {
        vuelos: [{ ...vuelo, cuposDisponibles: 0 }],
        hoteles: [{ ...hotel, habitacionesDisponibles: 0 }],
      },
    });

    mostrarOpciones();

    expect(screen.getByText("Vuelo agotado")).toBeInTheDocument();

    expect(screen.getByText("Hotel sin disponibilidad")).toBeInTheDocument();
  });

  test("permite elegir otro destino cuando es inválido", () => {
    useQuery.mockReturnValue({
      loading: false,
      error: new Error("El destino seleccionado no es válido."),
      data: undefined,
    });

    mostrarOpciones("dest-inexistente");

    expect(screen.getByRole("alert")).toHaveTextContent(
      "El destino seleccionado no es válido.",
    );

    expect(
      screen.getByRole("link", {
        name: "Elegir otro destino",
      }),
    ).toHaveAttribute("href", "/destinos");
  });

  test("permite reintentar cuando falla la consulta", async () => {
    const user = userEvent.setup();
    const refetch = jest.fn().mockResolvedValue({});

    useQuery.mockReturnValue({
      loading: false,
      error: new Error("Error de conexión"),
      data: undefined,
      refetch,
    });

    mostrarOpciones();

    expect(screen.getByRole("alert")).toHaveTextContent(
      "No pudimos consultar las opciones de viaje.",
    );

    await user.click(
      screen.getByRole("button", {
        name: "Reintentar consulta",
      }),
    );

    expect(refetch).toHaveBeenCalledTimes(1);
  });
});
