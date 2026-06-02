import { useEffect, useState } from "react";
import {
  obtenerEstudiantes,
  crearEstudiante,
  eliminarEstudiante,
  actualizarEstudiante,
} from "./services/estudiante.service";

type Estudiante = {
  id: string;
  nombre: string;
  email: string;
  curso: number;
};

export default function App() {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([]);

  // Formulario
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [curso, setCurso] = useState<number>(1);

  // Control de edición
  const [editandoId, setEditandoId] = useState<string | null>(null);

  // Cargar datos iniciales
  useEffect(() => {
    setEstudiantes(obtenerEstudiantes());
  }, []);

  // CREATE + UPDATE
  function handleSave() {
    if (!nombre.trim() || !email.trim()) return;

    if (editandoId) {
      // UPDATE
      actualizarEstudiante(editandoId, {
        nombre,
        email,
        curso,
      });
    } else {
      // CREATE
      crearEstudiante({
        id: crypto.randomUUID(),
        nombre,
        email,
        curso,
      });
    }

    setEstudiantes(obtenerEstudiantes());

    // reset
    setEditandoId(null);
    setNombre("");
    setEmail("");
    setCurso(1);
  }

  // DELETE
  function handleDelete(id: string) {
    eliminarEstudiante(id);
    setEstudiantes(obtenerEstudiantes());
  }

  // EDIT (cargar datos en formulario)
  function handleEdit(e: Estudiante) {
    setEditandoId(e.id);
    setNombre(e.nombre);
    setEmail(e.email);
    setCurso(e.curso);
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>📚 Estudiantes</h1>

      {/* FORMULARIO */}
      <div style={{ marginBottom: 20 }}>
        <h3>
          {editandoId ? "✏️ Editar estudiante" : "➕ Añadir estudiante"}
        </h3>

        <input
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <br />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />

        <input
          type="number"
          placeholder="Curso"
          value={curso}
          onChange={(e) => setCurso(Number(e.target.value))}
        />

        <br />

        <button onClick={handleSave}>
          {editandoId ? "💾 Guardar cambios" : "➕ Añadir estudiante"}
        </button>
      </div>

      {/* LISTA */}
      <ul>
        {estudiantes.map((e) => (
          <li key={e.id} style={{ marginBottom: 8 }}>
            {e.nombre} - {e.email} - Curso {e.curso}

            <button
              onClick={() => handleEdit(e)}
              style={{ marginLeft: 10 }}
            >
              ✏️ Editar
            </button>

            <button
              onClick={() => handleDelete(e.id)}
              style={{ marginLeft: 10 }}
            >
              ❌ Borrar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}