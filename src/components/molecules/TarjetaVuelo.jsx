const formatoPrecio = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  maximumFractionDigits: 0,
});

function formatearFecha(fecha) {
  return new Intl.DateTimeFormat("es-CL", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(fecha));
}

export default function TarjetaVuelo({ vuelo }) {
  return (
    <article className="tarjeta-opcion">
      <h3>{vuelo.aerolinea}</h3>
      <p>
        {vuelo.origen} → {vuelo.llegada}
      </p>
      <p>Salida: {formatearFecha(vuelo.fechaSalida)}</p>
      <p className="precio">{formatoPrecio.format(vuelo.precio)}</p>
      <p>
        {vuelo.cuposDisponibles > 0
          ? `${vuelo.cuposDisponibles} cupos disponibles`
          : "Vuelo agotado"}
      </p>
    </article>
  );
}
