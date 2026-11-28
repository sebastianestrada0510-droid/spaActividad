const prisma = require("../config/prisma");

const crearProducto = async (req, res) => {
    try {
        const producto = await prisma.producto.create({
            data: req.body,
        });

        res.status(201).json(producto);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const listarProductos = async (req, res) => {
    try {
        const productos = await prisma.producto.findMany({
            orderBy: {
                id: "desc",
            },
        });

        res.json(productos);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const obtenerProducto = async (req, res) => {
    try {
        const producto = await prisma.producto.findUnique({
            where: {
                id: Number(req.params.id),
            },
        });

        if (!producto) {
            return res.status(404).json({
                message: "Producto no encontrado",
            });
        }

        res.json(producto);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const actualizarProducto = async (req, res) => {
    try {
        const productoExistente = await prisma.producto.findUnique({
            where: {
                id: Number(req.params.id),
            },
        });

        if (!productoExistente) {
            return res.status(404).json({
                message: "Producto no encontrado",
            });
        }

        const producto = await prisma.producto.update({
            where: {
                id: Number(req.params.id),
            },
            data: req.body,
        });

        res.json(producto);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const eliminarProducto = async (req, res) => {
    const id = Number(req.params.id);

    try {
        const producto = await prisma.producto.findUnique({
            where: { id },
        });

        if (!producto) {
            return res.status(404).json({
                message: "Producto no encontrado",
            });
        }

        const detallesRelacionados = await prisma.detalleVenta.count({
            where: { productoId: id },
        });

        if (detallesRelacionados > 0) {
            return res.status(400).json({
                message: "No se puede eliminar el producto porque ya está incluido en ventas.",
            });
        }

        await prisma.producto.delete({
            where: {
                id,
            },
        });

        res.json({
            message: "Producto eliminado correctamente",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    crearProducto,
    listarProductos,
    obtenerProducto,
    actualizarProducto,
    eliminarProducto
}