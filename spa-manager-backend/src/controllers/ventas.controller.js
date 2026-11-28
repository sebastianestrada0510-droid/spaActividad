const prisma = require("../config/prisma");

const crearVenta = async (req, res) => {
    try {
        const {
            clienteId,
            empleadoId,
            metodoPago,
            items,
        } = req.body;

        let total = 0;

        for (const item of items) {
            total +=
                Number(item.precio) *
                Number(item.cantidad);
        }

        const venta = await prisma.venta.create({
            data: {
                clienteId: clienteId || null,
                empleadoId,
                metodoPago,
                total,

                detalles: {
                    create: items.map((item) => ({
                        productoId:
                            item.productoId || null,

                        servicioId:
                            item.servicioId || null,

                        cantidad: item.cantidad,

                        precio: item.precio,
                    })),
                },
            },

            include: {
                cliente: true,
                empleado: true,

                detalles: {
                    include: {
                        producto: true,
                        servicio: true,
                    },
                },
            },
        });

        for (const item of items) {
            if (item.productoId) {
                await prisma.producto.update({
                    where: {
                        id: item.productoId,
                    },

                    data: {
                        stock: {
                            decrement:
                                item.cantidad,
                        },
                    },
                });
            }
        }

        res.status(201).json(venta);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
};

const listarVentas = async (req, res) => {
    try {

        const ventas =
            await prisma.venta.findMany({

                include: {

                    cliente: true,

                    empleado: true,

                    detalles: {

                        include: {

                            producto: true,

                            servicio: true,

                        },

                    },

                },

                orderBy: {
                    id: "desc",
                },

            });

        res.json(ventas);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
};

const obtenerVenta = async (req, res) => {
    try {

        const venta =
            await prisma.venta.findUnique({
                where: {
                    id: Number(req.params.id),
                },

                include: {

                    cliente: true,

                    empleado: true,

                    detalles: {
                        include: {
                            producto: true,
                            servicio: true,
                        },
                    },

                },
            });

        if (!venta) {
            return res.status(404).json({
                message: "Venta no encontrada",
            });
        }

        res.json(venta);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
};

const actualizarVenta = async (req, res) => {
    try {
        const ventaExistente = await prisma.venta.findUnique({
            where: {
                id: Number(req.params.id),
            },
        });

        if (!ventaExistente) {
            return res.status(404).json({
                message: "Venta no encontrada",
            });
        }

        const venta = await prisma.venta.update({
            where: {
                id: Number(req.params.id),
            },
            data: req.body,
            include: {
                cliente: true,
                empleado: true,
            },
        });

        res.json(venta);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const eliminarVenta = async (req, res) => {
    const id = Number(req.params.id);

    try {
        const venta = await prisma.venta.findUnique({
            where: { id },
        });

        if (!venta) {
            return res.status(404).json({
                message: "Venta no encontrada",
            });
        }

        await prisma.detalleVenta.deleteMany({
            where: { ventaId: id },
        });

        await prisma.venta.delete({
            where: {
                id,
            },
        });

        res.json({
            message: "Venta eliminada correctamente",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    crearVenta,
    listarVentas,
    obtenerVenta,
    actualizarVenta,
    eliminarVenta,
};