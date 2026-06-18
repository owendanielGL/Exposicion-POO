export class Apuesta {

    private estado: string;

    constructor() {
        this.estado = "abierta";
    }

    public apostar(): void {

        if (this.estado === "abierta") {
            console.log("Apuesta realizada.");
        }
        else if (this.estado === "cerrada") {
            console.log("No se puede apostar. El partido ya inició.");
        }
        else if (this.estado === "pagada") {
            console.log("La apuesta ya fue pagada.");
        }

    }

    public cerrarApuesta(): void {

        if (this.estado === "abierta") {
            this.estado = "cerrada";
            console.log("Las apuestas han sido cerradas.");
        }

    }

    public pagarPremio(): void {

        if (this.estado === "cerrada") {
            this.estado = "pagada";
            console.log("Premio pagado.");
        }
        else {
            console.log("No se puede pagar todavía.");
        }

    }

}