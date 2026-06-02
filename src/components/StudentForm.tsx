type Props = {
  nombre: string;
  email: string;
  curso: number;
  setNombre: (v: string) => void;
  setEmail: (v: string) => void;
  setCurso: (v: number) => void;
  onSave: () => void;
  editando: boolean;
};

export default function StudentForm({
  nombre,
  email,
  curso,
  setNombre,
  setEmail,
  setCurso,
  onSave,
  editando,
}: Props) {
  return (
    <div>
      <h3>{editando ? "Editar estudiante" : "Añadir estudiante"}</h3>

      <input
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="number"
        value={curso}
        onChange={(e) => setCurso(Number(e.target.value))}
      />

      <button onClick={onSave}>
        {editando ? "Guardar" : "Añadir"}
      </button>
    </div>
  );
}