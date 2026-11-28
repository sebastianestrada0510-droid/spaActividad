const prisma = require("../config/prisma");

const abrirCaja = async (req, res) => {
    try {

        const cajaAbierta = await prisma.caja.findFirst({
            where: {
                abierta: true,
            },
        });

        if (cajaAbierta) {
            return res.status(400).json({
                message: "Ya existe una caja abierta",
            });
        }

        const caja = await prisma.caja.create({
            data: {
                montoInicial: Number(req.body.montoInicial),
                abierta: true,
            },
        });

        res.json(caja);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const obtenerCajaActual = async (req, res) => {
    try {

        const caja = await prisma.caja.findFirst({
            where: {
                abierta: true,
            },
        });

        res.json(caja);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const cerrarCaja = async (req, res) => {
    try {

        const caja = await prisma.caja.findFirst({
            where: {
                abierta: true,
            },
        });

        if (!caja) {
            return res.status(404).json({
                message: "No hay caja abierta",
            });
        }

        const cajaCerrada = await prisma.caja.update({
            where: {
                id: caja.id,
            },
            data: {
                abierta: false,
                montoFinal: Number(req.body.montoFinal),
            },
        });

        res.json(cajaCerrada);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    abrirCaja,
    obtenerCajaActual,
    cerrarCaja,
};