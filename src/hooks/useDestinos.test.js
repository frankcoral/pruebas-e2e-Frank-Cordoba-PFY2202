import { act, renderHook, waitFor } from "@testing-library/react";
import { obtenerDestinos } from "../services/destinosService";
import { useDestinos } from "./useDestinos";

jest.mock("../services/destinosService", () => ({
  obtenerDestinos: jest.fn(),
}));

describe("Hook useDestinos", () => {
  test("carga destinos, maneja errores y permite reintentar", async () => {
    const destinos = [
      {
        id: "dest-1",
        nombre: "San Pedro de Atacama",
        pais: "Chile",
        descripcion: "Destino turístico",
        actividades: ["Valle de la Luna"],
      },
    ];

    obtenerDestinos
      .mockResolvedValueOnce(destinos)
      .mockRejectedValueOnce(new Error("Servicio no disponible"))
      .mockResolvedValueOnce(destinos);

    const { result } = renderHook(() => useDestinos());

    await waitFor(() => {
      expect(result.current.estado).toBe("listo");
    });

    expect(result.current.destinos).toEqual(destinos);
    expect(result.current.error).toBeNull();

    act(() => {
      result.current.reintentar();
    });

    await waitFor(() => {
      expect(result.current.estado).toBe("error");
    });

    expect(result.current.error).toBe("Servicio no disponible");

    act(() => {
      result.current.reintentar();
    });

    await waitFor(() => {
      expect(result.current.estado).toBe("listo");
    });

    expect(result.current.destinos).toEqual(destinos);
    expect(result.current.error).toBeNull();
    expect(obtenerDestinos).toHaveBeenCalledTimes(3);
  });
});
