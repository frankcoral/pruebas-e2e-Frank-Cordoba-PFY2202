import { InMemoryCache } from "@apollo/client";
import { OBTENER_OPCIONES_VIAJE } from "../graphql/consultas";
import { apolloClient } from "./apolloClient";

describe("Cliente Apollo GraphQL", () => {
  test("configura correctamente la caché de Apollo", () => {
    expect(apolloClient.cache).toBeInstanceOf(InMemoryCache);
  });

  test("consulta vuelos y hoteles mediante GraphQL y MSW", async () => {
    const resultado = await apolloClient.query({
      query: OBTENER_OPCIONES_VIAJE,
      variables: { destinoId: "dest-1" },
      fetchPolicy: "no-cache",
    });

    expect(resultado.data.vuelos).toHaveLength(2);
    expect(resultado.data.hoteles).toHaveLength(2);

    expect(
      resultado.data.vuelos.every((vuelo) => vuelo.destinoId === "dest-1"),
    ).toBe(true);

    expect(
      resultado.data.hoteles.every((hotel) => hotel.destinoId === "dest-1"),
    ).toBe(true);
  });

  test("maneja el error de un destino inexistente", async () => {
    await expect(
      apolloClient.query({
        query: OBTENER_OPCIONES_VIAJE,
        variables: { destinoId: "dest-inexistente" },
        fetchPolicy: "no-cache",
      }),
    ).rejects.toThrow("El destino seleccionado no es válido.");
  });
});
