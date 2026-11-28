const prisma = require("../config/prisma");

const crearEmpleado = async (req, res) => {
    try {
        const empleado = await prisma.empleado.create({
            data: req.body,
        });

        res.status(201).json(empleado);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const listarEmpleados = async (req, res) => {
    try {
        const empleados = await prisma.empleado.findMany({
            orderBy: {
                id: "desc",
            },
        });

        res.json(empleados);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const obtenerEmpleado = async (req, res) => {
    try {
        const empleado = await prisma.empleado.findUnique({
            where: {
                id: parseInt(req.params.id),
            },
        });

        res.json(empleado);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const actualizarEmpleado = async (req, res) => {
    try {
        const empleado = await prisma.empleado.update({
            where: {
                id: parseInt(req.params.id),
            },
            data: req.body,
        });

        res.json(empleado);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const eliminarEmpleado = async (req, res) => {
    const id = parseInt(req.params.id);

    if (Number.isNaN(id)) {
        return res.status(400).json({
            message: "ID de empleado inválido",
        });
    }

    try {
        const empleado = await prisma.empleado.findUnique({
            where: {
                id,
            },
        });

        if (!empleado) {
            return res.status(404).json({
                message: "Empleado no encontrado",
            });
        }

        const citasRelacionadas = await prisma.cita.count({
            where: {
                empleadoId: id,
            },
        });

        const ventasRelacionadas = await prisma.venta.count({
            where: {
                empleadoId: id,
            },
        });

        if (citasRelacionadas > 0 || ventasRelacionadas > 0) {
            return res.status(400).json({
                message:
                    "No se puede eliminar el empleado porque tiene citas o ventas asociadas.",
            });
        }

        await prisma.empleado.delete({
            where: {
                id,
            },
        });

        res.json({
            message: "Empleado eliminado",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    crearEmpleado,
    listarEmpleados,
    obtenerEmpleado,
    actualizarEmpleado,
    eliminarEmpleado,
};