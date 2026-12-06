const formatoPrecio = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  maximumFractionDigits: 0,
});

export default function TarjetaHotel({ hotel }) {
  return (
    <article className="tarjeta-opcion">
      <h3>{hotel.nombre}</h3>
      <p>{hotel.ubicacion}</p>
      <p>Entrada: {hotel.fechaEntrada}</p>
      <p>Salida: {hotel.fechaSalida}</p>

      <p className="precio">
        {formatoPrecio.format(hotel.precioPorNoche)} por noche
      </p>

      <p>
        {hotel.habitacionesDisponibles > 0
          ? `${hotel.habitacionesDisponibles} habitaciones disponibles`
          : "Hotel sin disponibilidad"}
      </p>
    </article>
  );
}
