# App Delivery AP

## Descripción del proyecto

App Delivery AP es un proyecto de aplicación de delivery diseñado para permitir que los clientes realicen pedidos, consulten el estado de su orden y reciban actualizaciones durante el proceso de entrega.

El proyecto simula el desarrollo colaborativo de una aplicación utilizando herramientas de gestión de proyectos, comunicación, control de versiones y documentación.

## Objetivo general

Organizar el desarrollo de una App de Delivery mediante herramientas colaborativas como Slack, Jira, GitHub y Confluence, permitiendo una mejor comunicación, seguimiento de tareas, control de cambios y documentación del proyecto.

## Herramientas utilizadas

- Slack: comunicación del equipo de trabajo.
- Jira: gestión de tareas, errores y seguimiento del avance.
- GitHub: control de versiones y almacenamiento del código.
- Confluence: documentación técnica y funcional del proyecto.

## Problema identificado

Durante la revisión del flujo de pedidos se detectó que el estado del pedido no cambia correctamente.

El pedido permanece en “En preparación”, aunque el repartidor ya aceptó la entrega y debería cambiar a “En camino”.

## Relación con Jira

La incidencia fue registrada en Jira como:

- KAN-1: El estado del pedido no cambia correctamente.

También se crearon tareas relacionadas para revisar el endpoint, validar la interfaz y realizar pruebas funcionales.

## Flujo general del pedido

1. El cliente realiza un pedido.
2. El restaurante acepta el pedido.
3. El estado cambia a “En preparación”.
4. El repartidor acepta la entrega.
5. El estado debe cambiar a “En camino”.
6. El cliente visualiza el estado actualizado.

## Estado del proyecto

Proyecto en fase de análisis, organización y simulación de flujo de trabajo colaborativo.
