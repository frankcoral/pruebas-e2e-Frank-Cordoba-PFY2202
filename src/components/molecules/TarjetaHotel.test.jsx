import { render, screen } from "@testing-library/react";
import TarjetaHotel from "./TarjetaHotel";

const hotel = {
  id: "hotel-1",
  nombre: "Hotel Desierto Estelar",
  ubicacion: "San Pedro de Atacama",
  fechaEntrada: "2027-01-15",
  fechaSalida: "2027-01-20",
  precioPorNoche: 95000,
  habitacionesDisponibles: 8,
};

describe("TarjetaHotel", () => {
  test("muestra los datos y la disponibilidad del hotel", () => {
    render(<TarjetaHotel hotel={hotel} />);

    expect(
      screen.getByRole("heading", { name: "Hotel Desierto Estelar" }),
    ).toBeInTheDocument();

    expect(screen.getByText("San Pedro de Atacama")).toBeInTheDocument();
    expect(screen.getByText("Entrada: 2027-01-15")).toBeInTheDocument();
    expect(screen.getByText("Salida: 2027-01-20")).toBeInTheDocument();
    expect(screen.getByText(/95\.000/)).toBeInTheDocument();

    expect(screen.getByText("8 habitaciones disponibles")).toBeInTheDocument();
  });

  test("muestra un aviso cuando el hotel no tiene habitaciones", () => {
    render(<TarjetaHotel hotel={{ ...hotel, habitacionesDisponibles: 0 }} />);

    expect(screen.getByText("Hotel sin disponibilidad")).toBeInTheDocument();
  });
});
