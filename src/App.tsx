import { useState } from "react";
import { useStudents } from "./hooks/useStudents";

import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import type { Student } from "./domain/types/Student";

function App() {
  const { students, create, update, remove } = useStudents();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState(1);

  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSave = () => {
    if (!name || !email) return;

    if (editingId) {
      update(editingId, { name, email, course });
    } else {
      create({
        id: crypto.randomUUID(),
        name,
        email,
        course,
      });
    }

    setName("");
    setEmail("");
    setCourse(1);
    setEditingId(null);
  };

  const handleEdit = (s: Student) => {
    setName(s.name);
    setEmail(s.email);
    setCourse(s.course);
    setEditingId(s.id);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>📚 Students CRUD - Nivel 5</h1>

      <StudentForm
        name={name}
        email={email}
        course={course}
        setName={setName}
        setEmail={setEmail}
        setCourse={setCourse}
        onSave={handleSave}
        editing={!!editingId}
      />

      <StudentList
        students={students}
        onEdit={handleEdit}
        onDelete={remove}
      />
    </div>
  );
}

export default App;