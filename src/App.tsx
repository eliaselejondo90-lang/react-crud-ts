import { useState } from "react";
import { useStudents } from "./hooks/useStudents";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import type { Student } from "./domain/types/Student";

export default function App() {
  const { students, create, update, remove } = useStudents();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState(1);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSave = () => {
    console.log("SAVE CLICK");
    console.log({ name, email, course, editingId });

    if (!name.trim() || !email.trim()) {
      console.log("FALTAN DATOS");
      return;
    }

    if (editingId) {
      console.log("ACTUALIZANDO");

      update(editingId, {
        name,
        email,
        course,
      });
    } else {
      console.log("CREANDO");

      create({
        id: crypto.randomUUID(),
        name,
        email,
        course,
      });
    }

    console.log("STUDENT GUARDADO");

    setName("");
    setEmail("");
    setCourse(1);
    setEditingId(null);
  };

  const handleEdit = (student: Student) => {
    console.log("EDITANDO", student);

    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);
    setEditingId(student.id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📚 Students CRUD</h1>

      <StudentForm
        name={name}
        email={email}
        course={course}
        setName={setName}
        setEmail={setEmail}
        setCourse={setCourse}
        onSave={handleSave}
        editing={editingId !== null}
      />

      <StudentList
        students={students}
        onEdit={handleEdit}
        onDelete={remove}
      />
    </div>
  );
}