const express = require("express");

const router = express.Router();

const {
    abrirCaja,
    obtenerCajaActual,
    cerrarCaja,
} = require("../controllers/caja.controller");

router.post("/abrir", abrirCaja);

router.get("/actual", obtenerCajaActual);

router.put("/cerrar", cerrarCaja);

module.exports = router;