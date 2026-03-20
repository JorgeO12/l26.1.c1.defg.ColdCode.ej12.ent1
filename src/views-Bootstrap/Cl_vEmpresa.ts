export default class Cl_vEmpresa {
  lblTotalHombres: HTMLInputElement;
  lblPorcenMujeres: HTMLInputElement;
  btNuevoEmpleado: HTMLButtonElement;
  constructor() {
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
  reportar({ porcenMujeres, totalHombres }: { porcenMujeres: number; totalHombres: number }): void {
    this.lblTotalHombres!.innerHTML = `${totalHombres}`;
    this.lblPorcenMujeres!.innerHTML = `${porcenMujeres}`;
  }
}
