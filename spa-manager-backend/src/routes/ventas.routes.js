const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
    crearVenta,
    listarVentas,
    obtenerVenta,
    actualizarVenta,
    eliminarVenta,
} = require("../controllers/ventas.controller");

router.get("/", auth, listarVentas);

router.get("/:id", auth, obtenerVenta);

router.post("/", auth, crearVenta);

router.put("/:id", auth, actualizarVenta);

router.delete("/:id", auth, eliminarVenta);

module.exports = router;