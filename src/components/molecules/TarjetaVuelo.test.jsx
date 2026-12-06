import { render, screen } from "@testing-library/react";
import TarjetaVuelo from "./TarjetaVuelo";

const vuelo = {
  id: "vuelo-1",
  aerolinea: "LATAM",
  origen: "Santiago",
  llegada: "Calama",
  fechaSalida: "2027-01-15T12:00:00",
  precio: 89990,
  cuposDisponibles: 5,
};

describe("TarjetaVuelo", () => {
  test("muestra los datos y la disponibilidad del vuelo", () => {
    render(<TarjetaVuelo vuelo={vuelo} />);

    expect(screen.getByRole("heading", { name: "LATAM" })).toBeInTheDocument();

    expect(screen.getByText("Santiago → Calama")).toBeInTheDocument();
    expect(screen.getByText(/Salida:/)).toBeInTheDocument();
    expect(screen.getByText(/89\.990/)).toBeInTheDocument();
    expect(screen.getByText("5 cupos disponibles")).toBeInTheDocument();
  });

  test("muestra Vuelo agotado cuando no quedan cupos", () => {
    render(<TarjetaVuelo vuelo={{ ...vuelo, cuposDisponibles: 0 }} />);

    expect(screen.getByText("Vuelo agotado")).toBeInTheDocument();
  });
});
