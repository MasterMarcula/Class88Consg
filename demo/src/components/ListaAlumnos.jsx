// ListaAlumnos.jsx
import TarjetaAlumno from "./TarjetaAlumno";

function ListaAlumnos({ alumnos, onEliminarAlumno }) {
  return (
    <section className="seccion-alumnos">
      <h2>Alumnos registrados</h2>

      {alumnos.length === 0 ? (
        <p>No hay alumnos registrados.</p>
      ) : (
        <div className="lista-alumnos">
          {alumnos.map((alumno) => (
            <TarjetaAlumno
              key={alumno.id}
              alumno={alumno}
              onEliminar={onEliminarAlumno}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ListaAlumnos;
