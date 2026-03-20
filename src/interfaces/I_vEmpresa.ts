// src/interfaces/I_vBodega.ts
export interface I_vEmpresa {
  // En lugar de exponer el botón HTML, exponemos una acción
  onNuevoEmpleado(callback: () => void): void;
  reportar(porcenMujeres: number, totalHombres: number): void;
}
