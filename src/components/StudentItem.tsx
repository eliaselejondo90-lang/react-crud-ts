import type { Student } from "../domain/types/Student";

type Props = {
  student: Student;
  onEdit: (s: Student) => void;
  onDelete: (id: string) => void;
};

export default function StudentItem({
  student,
  onEdit,
  onDelete,
}: Props) {
  return (
    <li>
      <span>
        {student.name} - {student.email} - Curso {student.course}
      </span>

      <button
        type="button"
        onClick={() => onEdit(student)}
      >
        Editar
      </button>

      <button
        type="button"
        onClick={() => onDelete(student.id)}
      >
        Eliminar
      </button>
    </li>
  );
}