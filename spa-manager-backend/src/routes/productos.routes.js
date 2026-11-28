const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
    crearProducto,
    listarProductos,
    obtenerProducto,
    actualizarProducto,
    eliminarProducto,
} = require("../controllers/productos.controller");

router.get("/", auth, listarProductos);

router.get("/:id", auth, obtenerProducto);

router.post("/", auth, crearProducto);

router.put("/:id", auth, actualizarProducto);

router.delete("/:id", auth, eliminarProducto);

module.exports = router;