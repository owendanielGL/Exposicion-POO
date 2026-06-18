import { EstadoApuesta } from "./IEstadoApuesta";
import { ApuestaMundial } from "../ApuestaMundial";
import { Cerrada } from "./Cerrada";

export class Abierta implements EstadoApuesta {

    public apostar(apuesta: ApuestaMundial): void {
        console.log("La apuesta fue registrada correctamente.");
    }
    public cerrar(apuesta: ApuestaMundial): void {
        console.log("Las apuestas han sido cerradas.");
        apuesta.setEstado(new Cerrada());
    }
    public pagar(apuesta: ApuestaMundial): void {
        console.log("No es posible pagar una apuesta que sigue abierta.");
    }
}