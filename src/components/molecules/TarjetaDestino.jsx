import { Link } from "react-router";

export default function TarjetaDestino({ destino }) {
  return (
    <article className="tarjeta-destino">
      <div className="tarjeta-contenido">
        <p className="pais-destino">{destino.pais}</p>
        <h2>{destino.nombre}</h2>
        <p>{destino.descripcion}</p>

        <h3>Actividades populares</h3>
        <ul>
          {destino.actividades.map((actividad) => (
            <li key={actividad}>{actividad}</li>
          ))}
        </ul>

        <Link className="enlace-destino" to={`/destinos/${destino.id}`}>
          Ver vuelos y hoteles
        </Link>
      </div>
    </article>
  );
}
