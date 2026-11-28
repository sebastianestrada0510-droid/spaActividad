const prisma = require("../config/prisma");

const crearDiseno = async (req, res) => {
    try {
        const diseno = await prisma.diseno.create({
            data: req.body,
        });

        res.status(201).json(diseno);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const listarDisenos = async (req, res) => {
    try {
        const disenos = await prisma.diseno.findMany({
            orderBy: {
                id: "desc",
            },
        });

        res.json(disenos);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const obtenerDiseno = async (req, res) => {
    try {
        const diseno = await prisma.diseno.findUnique({
            where: {
                id: Number(req.params.id),
            },
        });

        if (!diseno) {
            return res.status(404).json({
                message: "Diseño no encontrado",
            });
        }

        res.json(diseno);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const actualizarDiseno = async (req, res) => {
    try {
        const disenoExistente = await prisma.diseno.findUnique({
            where: {
                id: Number(req.params.id),
            },
        });

        if (!disenoExistente) {
            return res.status(404).json({
                message: "Diseño no encontrado",
            });
        }

        const diseno = await prisma.diseno.update({
            where: {
                id: Number(req.params.id),
            },
            data: req.body,
        });

        res.json(diseno);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const eliminarDiseno = async (req, res) => {
    const id = Number(req.params.id);

    try {
        const diseno = await prisma.diseno.findUnique({
            where: { id },
        });

        if (!diseno) {
            return res.status(404).json({
                message: "Diseño no encontrado",
            });
        }

        await prisma.diseno.delete({
            where: {
                id,
            },
        });

        res.json({
            message: "Diseño eliminado correctamente",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    crearDiseno,
    listarDisenos,
    obtenerDiseno,
    actualizarDiseno,
    eliminarDiseno,
};