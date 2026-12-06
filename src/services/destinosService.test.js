import { http, HttpResponse } from "msw";
import { server } from "../mocks/server";
import { REST_DESTINOS_URL } from "../config/api";
import { obtenerDestinos } from "./destinosService";

describe("Servicio REST de destinos", () => {
  test("obtiene correctamente los seis destinos", async () => {
    const destinos = await obtenerDestinos();

    expect(destinos).toHaveLength(6);
    expect(destinos[0]).toHaveProperty("id");
    expect(destinos[0]).toHaveProperty("nombre");
    expect(destinos[0]).toHaveProperty("pais");
    expect(Array.isArray(destinos[0].actividades)).toBe(true);
  });

  test("maneja correctamente un error HTTP 404", async () => {
    server.use(
      http.get(REST_DESTINOS_URL, () => {
        return new HttpResponse(null, { status: 404 });
      }),
    );

    await expect(obtenerDestinos()).rejects.toThrow(/No se encontr/);
  });

  test("maneja correctamente un error HTTP 500", async () => {
    server.use(
      http.get(REST_DESTINOS_URL, () => {
        return new HttpResponse(null, { status: 500 });
      }),
    );

    await expect(obtenerDestinos()).rejects.toThrow(/temporalmente/);
  });

  test("rechaza datos con un formato incorrecto", async () => {
    server.use(
      http.get(REST_DESTINOS_URL, () => {
        return HttpResponse.json([{ id: "destino-invalido", nombre: "" }]);
      }),
    );

    await expect(obtenerDestinos()).rejects.toThrow(/formato incorrecto/);
  });
});

test("maneja un error HTTP 403", async () => {
  server.use(
    http.get(REST_DESTINOS_URL, () => {
      return new HttpResponse(null, { status: 403 });
    }),
  );

  await expect(obtenerDestinos()).rejects.toThrow(
    "No se pudieron obtener los destinos.",
  );
});

test("rechaza una respuesta JSON malformada", async () => {
  server.use(
    http.get(REST_DESTINOS_URL, () => {
      return new HttpResponse("{json-invalido", {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }),
  );

  await expect(obtenerDestinos()).rejects.toThrow(
    "El servicio de destinos devolvió una respuesta no válida.",
  );
});

test("maneja un fallo de conexión con el servidor", async () => {
  server.use(
    http.get(REST_DESTINOS_URL, () => {
      return HttpResponse.error();
    }),
  );

  await expect(obtenerDestinos()).rejects.toThrow(
    "No se pudo conectar con el servicio de destinos.",
  );
});
