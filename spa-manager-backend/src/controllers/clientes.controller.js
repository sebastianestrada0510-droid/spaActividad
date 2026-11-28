const prisma = require("../config/prisma");

const crearCliente = async (req, res) => {
    try {
        const cliente = await prisma.cliente.create({
            data: req.body,
        });

        res.status(201).json(cliente);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const listarClientes = async (req, res) => {
    try {
        const clientes =
            await prisma.cliente.findMany({
                orderBy: {
                    id: "desc",
                },
            });

        res.json(clientes);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const actualizarCliente = async (req, res) => {
    try {
        const clienteExistente = await prisma.cliente.findUnique({
            where: {
                id: Number(req.params.id),
            },
        });

        if (!clienteExistente) {
            return res.status(404).json({
                message: "Cliente no encontrado",
            });
        }

        const cliente = await prisma.cliente.update({
            where: {
                id: Number(req.params.id),
            },
            data: req.body,
        });

        res.json(cliente);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const eliminarCliente = async (req, res) => {
    const id = Number(req.params.id);

    try {
        const cliente = await prisma.cliente.findUnique({
            where: { id },
        });

        if (!cliente) {
            return res.status(404).json({
                message: "Cliente no encontrado",
            });
        }

        const citasRelacionadas = await prisma.cita.count({
            where: { clienteId: id },
        });

        const ventasRelacionadas = await prisma.venta.count({
            where: { clienteId: id },
        });

        if (citasRelacionadas > 0 || ventasRelacionadas > 0) {
            return res.status(400).json({
                message: "No se puede eliminar el cliente porque tiene citas o ventas asociadas.",
            });
        }

        await prisma.cliente.delete({
            where: {
                id,
            },
        });

        res.json({
            message: "Cliente eliminado correctamente",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};
const obtenerCliente = async (req, res) => {
    try {
        const cliente = await prisma.cliente.findUnique({
            where: {
                id: Number(req.params.id),
            },
        });

        if (!cliente) {
            return res.status(404).json({
                message: "Cliente no encontrado",
            });
        }

        res.json(cliente);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    crearCliente,
    listarClientes,
    eliminarCliente,
    actualizarCliente,
    obtenerCliente
};