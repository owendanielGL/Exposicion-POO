import { ApuestaMundial } from "../ApuestaMundial";

export interface EstadoApuesta {

    apostar(apuesta: ApuestaMundial): void;

    cerrar(apuesta: ApuestaMundial): void;

    pagar(apuesta: ApuestaMundial): void;

}