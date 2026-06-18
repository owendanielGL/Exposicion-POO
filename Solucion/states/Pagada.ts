import { EstadoApuesta } from "./IEstadoApuesta";
import { ApuestaMundial } from "../ApuestaMundial";

export class Pagada implements EstadoApuesta {

    public apostar(apuesta: ApuestaMundial): void {
        console.log("La apuesta ya finalizó.");
    }
    public cerrar(apuesta: ApuestaMundial): void {
        console.log("La apuesta ya fue pagada.");
    }
    public pagar(apuesta: ApuestaMundial): void {
        console.log("El premio ya fue entregado.");
    }
}