import type { Student } from "../domain/types/Student";

const STORAGE_KEY = "students";

const getStoredStudents = (): Student[] => {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) {
    return [
      {
        id: "1",
        name: "Ana",
        email: "ana@mail.com",
        course: 2,
      },
      {
        id: "2",
        name: "Luis",
        email: "luis@mail.com",
        course: 3,
      },
    ];
  }

  return JSON.parse(data);
};

let students: Student[] = getStoredStudents();

const save = () => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(students)
  );
};

export const studentService = {
  getAll: () => students,

  create: (student: Student) => {
    students.push(student);
    save();
  },

  update: (id: string, data: Partial<Student>) => {
    students = students.map((s) =>
      s.id === id ? { ...s, ...data } : s
    );

    save();
  },

  remove: (id: string) => {
    students = students.filter((s) => s.id !== id);

    save();
  },
};