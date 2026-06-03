type Props = {
  name: string;
  email: string;
  course: number;
  setName: (v: string) => void;
  setEmail: (v: string) => void;
  setCourse: (v: number) => void;
  onSave: () => void;
  editing: boolean;
};

export default function StudentForm({
  name,
  email,
  course,
  setName,
  setEmail,
  setCourse,
  onSave,
  editing,
}: Props) {
  return (
    <div>
      <input
        placeholder="Nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="number"
        value={course}
        onChange={(e) => setCourse(Number(e.target.value))}
      />

      <button onClick={onSave}>
        {editing ? "Guardar" : "Añadir"}
      </button>
    </div>
  );
}