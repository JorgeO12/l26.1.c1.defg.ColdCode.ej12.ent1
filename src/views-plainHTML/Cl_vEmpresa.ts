export default class Cl_vEmpresa {
  lblTotalHombres: HTMLInputElement;
  lblPorcenMujeres: HTMLInputElement;
  btNuevoEmpleado: HTMLButtonElement;
  vista: HTMLElement | null;
  constructor() {
    this.vista = document.getElementById("body");
    this.btNuevoEmpleado = document.getElementById(
      "body_btNuevoEmpleado",
    ) as HTMLButtonElement;
    this.lblTotalHombres = document.getElementById(
      "body_lblTotalHombres",
    ) as HTMLInputElement;
    this.lblPorcenMujeres = document.getElementById(
      "body_lblPorcenMujeres",
    ) as HTMLInputElement;
    
  }
  reportar({ porcenMujeres, totalHombres }: { porcenMujeres: number; totalHombres: number }): void 
   {
    this.lblPorcenMujeres!.innerHTML = `${porcenMujeres}%`;
    this.lblTotalHombres!.innerHTML = `${totalHombres}`;
  }
  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }
  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}
