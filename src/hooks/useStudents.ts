import { useState } from "react";
import type { Student } from "../domain/types/Student";
import { studentService } from "../services/studentService";

export function useStudents() {
  const [students, setStudents] = useState<Student[]>(
    studentService.getAll()
  );

  const refresh = () => {
    setStudents([...studentService.getAll()]);
  };

  const create = (student: Student) => {
    studentService.create(student);
    refresh();
  };

  const update = (id: string, data: Partial<Student>) => {
    studentService.update(id, data);
    refresh();
  };

  const remove = (id: string) => {
    studentService.remove(id);
    refresh();
  };

  return { students, create, update, remove };
}