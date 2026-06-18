# Exposicion-POO
Patrón de Diseño State - Sistema de Apuestas Mundial 2026
Integrantes
Gonzaléz Lugo Owen Daniel
Descripción del Proyecto

Este proyecto implementa el patrón de diseño State (Estado) mediante un sistema de apuestas para el Mundial 2026.

Una apuesta puede encontrarse en diferentes estados durante su ciclo de vida:

Abierta
Cerrada
Pagada

Dependiendo del estado actual, las acciones permitidas cambian automáticamente.

Problema

Inicialmente, el sistema podría desarrollarse utilizando múltiples estructuras condicionales (if-else o switch) para controlar los cambios de comportamiento según el estado de la apuesta. Sin embargo, esta solución dificulta el mantenimiento y la escalabilidad del código.

Solución

Se aplicó el patrón de diseño State, permitiendo encapsular el comportamiento de cada estado en clases independientes.

Los estados implementados son:

Abierta
Cerrada
Pagada

De esta forma, el comportamiento de la apuesta cambia dinámicamente según su estado actual.

Estructura del Proyecto
Solucion/
│
├── ApuestaMundial.ts
├── index.ts
│
└── states/
    ├── IEstadoApuesta.ts
    ├── Abierta.ts
    ├── Cerrada.ts
    └── Pagada.ts
Componentes del Patrón State
Context
ApuestaMundial
State
IEstadoApuesta
Concrete States
Abierta
Cerrada
Pagada
Flujo de Estados
Abierta
   |
   v
Cerrada
   |
   v
Pagada
Tecnologías Utilizadas
TypeScript
Programación Orientada a Objetos
Patrón de Diseño State
Ejecución

Para ejecutar el proyecto:

ts-node index.ts
Resultado Esperado

El sistema mostrará en consola los datos de una apuesta y cómo cambia su comportamiento al pasar por los estados Abierta, Cerrada y Pagada.

Conclusión

La aplicación del patrón State permitió separar la lógica de cada estado en clases independientes, eliminando la necesidad de utilizar múltiples estructuras condicionales. Esto mejora la organización, el mantenimiento y la escalabilidad del sistema.
