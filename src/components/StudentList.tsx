import StudentItem from "./StudentItem";
import type { Student } from "../domain/types/Student";

type Props = {
  students: Student[];
  onEdit: (s: Student) => void;
  onDelete: (id: string) => void;
};

export default function StudentList({
  students,
  onEdit,
  onDelete,
}: Props) {
  return (
    <ul>
      {students.map((s) => (
        <StudentItem
          key={s.id}
          student={s}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}