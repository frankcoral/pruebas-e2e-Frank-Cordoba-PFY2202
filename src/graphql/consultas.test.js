import { print } from "graphql";
import { GRAPHQL_URL } from "../config/api";
import { OBTENER_OPCIONES_VIAJE } from "./consultas";

async function consultarOpciones(destinoId) {
  const respuesta = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: print(OBTENER_OPCIONES_VIAJE),
      variables: { destinoId },
    }),
  });

  return {
    status: respuesta.status,
    resultado: await respuesta.json(),
  };
}

describe("Consultas GraphQL con MSW", () => {
  test("obtiene los vuelos y hoteles de San Pedro de Atacama", async () => {
    const { status, resultado } = await consultarOpciones("dest-1");

    expect(status).toBe(200);
    expect(resultado.data.vuelos).toHaveLength(2);
    expect(resultado.data.hoteles).toHaveLength(2);

    expect(
      resultado.data.vuelos.every((vuelo) => vuelo.destinoId === "dest-1"),
    ).toBe(true);

    expect(
      resultado.data.hoteles.every((hotel) => hotel.destinoId === "dest-1"),
    ).toBe(true);
  });

  test("filtra correctamente los resultados de Buenos Aires", async () => {
    const { resultado } = await consultarOpciones("dest-2");

    expect(resultado.data.vuelos).toHaveLength(2);
    expect(resultado.data.hoteles).toHaveLength(2);

    expect(
      resultado.data.vuelos.every((vuelo) => vuelo.destinoId === "dest-2"),
    ).toBe(true);

    expect(
      resultado.data.hoteles.every((hotel) => hotel.destinoId === "dest-2"),
    ).toBe(true);
  });

  test("informa un error cuando el destino es inválido", async () => {
    const { status, resultado } = await consultarOpciones("dest-inexistente");

    expect(status).toBe(200);
    expect(resultado.errors[0].message).toBe(
      "El destino seleccionado no es válido.",
    );
  });
});
