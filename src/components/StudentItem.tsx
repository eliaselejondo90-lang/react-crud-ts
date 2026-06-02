type Estudiante = {
  id: string;
  nombre: string;
  email: string;
  curso: number;
};

type Props = {
  estudiante: Estudiante;
  onEdit: (e: Estudiante) => void;
  onDelete: (id: string) => void;
};

export default function StudentItem({
  estudiante,
  onEdit,
  onDelete,
}: Props) {
  return (
    <li>
      {estudiante.nombre} - {estudiante.email} - Curso {estudiante.curso}

      <button onClick={() => onEdit(estudiante)}>Editar</button>
      <button onClick={() => onDelete(estudiante.id)}>Borrar</button>
    </li>
  );
}