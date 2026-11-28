const prisma = require("../config/prisma");

const crearCategoria = async (req, res) => {
    try {
        const categoria = await prisma.categoria.create({
            data: req.body,
        });

        res.status(201).json(categoria);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const listarCategorias = async (req, res) => {
    try {
        const categorias = await prisma.categoria.findMany();

        res.json(categorias);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const obtenerCategoria = async (req, res) => {
    try {
        const categoria = await prisma.categoria.findUnique({
            where: {
                id: Number(req.params.id),
            },
        });

        if (!categoria) {
            return res.status(404).json({
                message: "Categoría no encontrada",
            });
        }

        res.json(categoria);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const actualizarCategoria = async (req, res) => {
    try {
        const categoriaExistente = await prisma.categoria.findUnique({
            where: {
                id: Number(req.params.id),
            },
        });

        if (!categoriaExistente) {
            return res.status(404).json({
                message: "Categoría no encontrada",
            });
        }

        const categoria = await prisma.categoria.update({
            where: {
                id: Number(req.params.id),
            },
            data: req.body,
        });

        res.json(categoria);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const eliminarCategoria = async (req, res) => {
    const id = Number(req.params.id);

    try {
        const categoria = await prisma.categoria.findUnique({
            where: { id },
        });

        if (!categoria) {
            return res.status(404).json({
                message: "Categoría no encontrada",
            });
        }

        const serviciosRelacionados = await prisma.servicio.count({
            where: { categoriaId: id },
        });

        if (serviciosRelacionados > 0) {
            return res.status(400).json({
                message: "No se puede eliminar una categoría que tiene servicios asociados.",
            });
        }

        await prisma.categoria.delete({
            where: {
                id,
            },
        });

        res.json({
            message: "Categoría eliminada",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    crearCategoria,
    listarCategorias,
    obtenerCategoria,
    actualizarCategoria,
    eliminarCategoria,
};