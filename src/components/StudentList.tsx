import StudentItem from "./StudentItem";

type Estudiante = {
  id: string;
  nombre: string;
  email: string;
  curso: number;
};

type Props = {
  estudiantes: Estudiante[];
  onEdit: (e: Estudiante) => void;
  onDelete: (id: string) => void;
};

export default function StudentList({
  estudiantes,
  onEdit,
  onDelete,
}: Props) {
  return (
    <ul>
      {estudiantes.map((e) => (
        <StudentItem
          key={e.id}
          estudiante={e}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}