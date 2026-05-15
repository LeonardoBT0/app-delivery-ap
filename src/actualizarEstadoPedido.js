// KAN-1: Corrección del cambio de estado del pedido
// Este archivo simula la lógica para actualizar el estado de un pedido
// cuando el repartidor acepta la entrega.

function actualizarEstadoPedido(pedido, repartidorAcepto) {
    if (!pedido) {
        return {
            success: false,
            mensaje: "No se encontró información del pedido."
        };
    }

    if (pedido.estado === "En preparación" && repartidorAcepto === true) {
        pedido.estado = "En camino";

        return {
            success: true,
            mensaje: "El estado del pedido fue actualizado correctamente.",
            pedido: pedido
        };
    }

    return {
        success: false,
        mensaje: "El estado del pedido no requiere actualización.",
        pedido: pedido
    };
}

// Simulación de prueba
const pedidoEjemplo = {
    id: 1,
    cliente: "Cliente de prueba",
    restaurante: "Restaurante demo",
    estado: "En preparación"
};

const resultado = actualizarEstadoPedido(pedidoEjemplo, true);

console.log(resultado);
