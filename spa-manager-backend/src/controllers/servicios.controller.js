const prisma = require("../config/prisma");

const crearServicio = async (req, res) => {
    try {
        const servicio = await prisma.servicio.create({
            data: req.body,
        });

        res.status(201).json(servicio);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const listarServicios = async (req, res) => {
    try {
        const servicios = await prisma.servicio.findMany({
            include: {
                categoria: true,
            },
        });

        res.json(servicios);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const obtenerServicio = async (req, res) => {
    try {
        const servicio = await prisma.servicio.findUnique({
            where: {
                id: Number(req.params.id),
            },
            include: {
                categoria: true,
            },
        });

        res.json(servicio);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const actualizarServicio = async (req, res) => {
    try {
        const servicioExistente = await prisma.servicio.findUnique({
            where: {
                id: Number(req.params.id),
            },
        });

        if (!servicioExistente) {
            return res.status(404).json({
                message: "Servicio no encontrado",
            });
        }

        const servicio = await prisma.servicio.update({
            where: {
                id: Number(req.params.id),
            },
            data: req.body,
        });

        res.json(servicio);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const eliminarServicio = async (req, res) => {
    const id = Number(req.params.id);

    try {
        const servicio = await prisma.servicio.findUnique({
            where: { id },
        });

        if (!servicio) {
            return res.status(404).json({
                message: "Servicio no encontrado",
            });
        }

        const citasRelacionadas = await prisma.cita.count({
            where: { servicioId: id },
        });

        const detallesRelacionados = await prisma.detalleVenta.count({
            where: { servicioId: id },
        });

        if (citasRelacionadas > 0 || detallesRelacionados > 0) {
            return res.status(400).json({
                message: "No se puede eliminar el servicio porque está asociado a citas o ventas.",
            });
        }

        await prisma.servicio.delete({
            where: {
                id,
            },
        });

        res.json({
            message: "Servicio eliminado",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    crearServicio,
    listarServicios,
    obtenerServicio,
    actualizarServicio,
    eliminarServicio,
};
