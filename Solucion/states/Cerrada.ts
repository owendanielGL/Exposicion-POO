import { EstadoApuesta } from "./IEstadoApuesta";
import { ApuestaMundial } from "../ApuestaMundial";
import { Pagada } from "./Pagada";

export class Cerrada implements EstadoApuesta {

    public apostar(apuesta: ApuestaMundial): void {
        console.log("No se puede apostar porque el partido ya comenzó.");
    }
    public cerrar(apuesta: ApuestaMundial): void {
        console.log("La apuesta ya está cerrada.");
    }
    public pagar(apuesta: ApuestaMundial): void {
        console.log("El premio ha sido pagado.");
        apuesta.setEstado(new Pagada());
    }
}