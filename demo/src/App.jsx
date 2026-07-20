import { useState } from "react";
import FormularioAlumno from "./components/FormularioAlumno";
import ResumenAlumnos from "./components/ResumenAlumnos";
import ListaAlumnos from "./components/ListaAlumnos";
import "./App.css";

function App() {
  const [alumnos, setAlumnos] = useState([
    { id: 1, nombre: "Ana", curso: "5.º año" },
    { id: 2, nombre: "Martín", curso: "4.º año" },
  ]);

  function agregarAlumno({ nombre, curso }) {
    const nuevoAlumno = {
      id: Date.now(),
      nombre: nombre,
      curso: curso,
    };

    setAlumnos([...alumnos, nuevoAlumno]);
  }

  function eliminarAlumno(id) {
    const confirmar = confirm("¿Deseás eliminar este alumno?");
    if (!confirmar) return;

    const alumnosActualizados = alumnos.filter((alumno) => alumno.id !== id);
    setAlumnos(alumnosActualizados);
  }

  return (
    <main className="contenedor">
      <h1>Registro de alumnos</h1>
      
      <FormularioAlumno onAgregarAlumno={agregarAlumno} />
      
      <ResumenAlumnos total={alumnos.length} />
      
      <ListaAlumnos alumnos={alumnos} onEliminarAlumno={eliminarAlumno} />
    </main>
  );
}

export default App;
