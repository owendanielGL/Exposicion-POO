import { EstadoApuesta } from "./states/IEstadoApuesta";
import { Abierta } from "./states/Abierta";

export class ApuestaMundial {

    private estado: EstadoApuesta;

    constructor(
        private apostador: string,
        private partido: string,
        private equipo: string,
        private valor: number
    ) {
        this.estado = new Abierta();
    }
    public setEstado(estado: EstadoApuesta): void {
        this.estado = estado;
    }
    public apostar(): void {
        this.estado.apostar(this);
    }
    public cerrar(): void {
        this.estado.cerrar(this);
    }
    public pagar(): void {
        this.estado.pagar(this);
    }
    public mostrarApuesta(): void {
        console.log("===== DATOS DE LA APUESTA =====");
        console.log("Apostador:", this.apostador);
        console.log("Partido:", this.partido);
        console.log("Equipo elegido:", this.equipo);
        console.log("Valor apostado: $" + this.valor);
        console.log("===============================");
    }
}