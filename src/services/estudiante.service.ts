import type { Estudiante } from "../domain/types/Estudiante";

let estudiantes: Estudiante[] = [
  {
    id: "1",
    nombre: "Ana",
    email: "ana@mail.com",
    curso: 2,
  },
  {
    id: "2",
    nombre: "Luis",
    email: "luis@mail.com",
    curso: 3,
  },
];

export function crearEstudiante(estudiante: Estudiante): Estudiante {
  estudiantes.push(estudiante);
  return estudiante;
}

export function obtenerEstudiantes(): Estudiante[] {
  return estudiantes;
}

export function actualizarEstudiante(
  id: string,
  cambios: Partial<Estudiante>
): Estudiante | null {
  const index = estudiantes.findIndex((e) => e.id === id);

  if (index === -1) return null;

  estudiantes[index] = {
    ...estudiantes[index],
    ...cambios,
  };

  return estudiantes[index];
}

export function eliminarEstudiante(id: string): boolean {
  const inicial = estudiantes.length;

  estudiantes = estudiantes.filter((e) => e.id !== id);

  return estudiantes.length !== inicial;
}

export type EstudiantePublico = Pick<
  Estudiante,
  "id" | "nombre" | "curso"
>;

export function obtenerEstudiantesPublicos(): EstudiantePublico[] {
  return estudiantes.map(({ id, nombre, curso }) => ({
    id,
    nombre,
    curso,
  }));
}