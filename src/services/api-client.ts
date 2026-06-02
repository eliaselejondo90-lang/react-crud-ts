export interface RespuestaAPI<T> {
  codigoEstado: number;
  exito: boolean;
  datos: T;
  errores?: string[];
}

export function obtenerRecurso<T>(endpoint: string): Promise<RespuestaAPI<T>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Consultando endpoint: ${endpoint}`);

      resolve({
        codigoEstado: 200,
        exito: true,
        datos: {} as T,
      });
    }, 500);
  });
}