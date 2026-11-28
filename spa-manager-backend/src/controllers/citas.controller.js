const prisma = require("../config/prisma");

const crearCita = async (req, res) => {
    try {
        const cita = await prisma.cita.create({
            data: req.body,
        });

        res.status(201).json(cita);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const listarCitas = async (req, res) => {
    try {
        const citas = await prisma.cita.findMany({
            include: {
                cliente: true,
                empleado: true,
                servicio: true,
            },
            orderBy: {
                fecha: "asc",
            },
        });

        res.json(citas);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const obtenerCita = async (req, res) => {
    try {
        const cita = await prisma.cita.findUnique({
            where: {
                id: parseInt(req.params.id),
            },
            include: {
                cliente: true,
                empleado: true,
                servicio: true,
            },
        });

        if (!cita) {
            return res.status(404).json({
                message: "Cita no encontrada",
            });
        }

        res.json(cita);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const actualizarCita = async (req, res) => {
    try {
        const citaExistente = await prisma.cita.findUnique({
            where: {
                id: parseInt(req.params.id),
            },
        });

        if (!citaExistente) {
            return res.status(404).json({
                message: "Cita no encontrada",
            });
        }

        const cita = await prisma.cita.update({
            where: {
                id: parseInt(req.params.id),
            },
            data: req.body,
        });

        res.json(cita);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const eliminarCita = async (req, res) => {
    const id = parseInt(req.params.id);

    try {
        const cita = await prisma.cita.findUnique({
            where: { id },
        });

        if (!cita) {
            return res.status(404).json({
                message: "Cita no encontrada",
            });
        }

        await prisma.cita.delete({
            where: {
                id,
            },
        });

        res.json({
            message: "Cita eliminada",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    crearCita,
    listarCitas,
    obtenerCita,
    actualizarCita,
    eliminarCita,
};
