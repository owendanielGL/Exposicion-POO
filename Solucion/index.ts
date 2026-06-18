import { ApuestaMundial } from "./ApuestaMundial";

console.log("SISTEMA DE APUESTAS MUNDIAL 2026\n");

const apuesta = new ApuestaMundial(
    "Owen",
    "Ecuador vs Curazao",
    "Ecuador",
    50
);

apuesta.mostrarApuesta();

console.log("\nEstado: Abierta");
apuesta.apostar();

console.log("\nCambiando a estado Cerrada...");
apuesta.cerrar();

apuesta.apostar();

console.log("\nPagando premio...");
apuesta.pagar();

apuesta.apostar();

apuesta.pagar();