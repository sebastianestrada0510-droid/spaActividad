const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
    crearServicio,
    listarServicios,
    obtenerServicio,
    actualizarServicio,
    eliminarServicio,
} = require("../controllers/servicios.controller");

router.get("/", auth, listarServicios);

router.get("/:id", auth, obtenerServicio);

router.post("/", auth, crearServicio);

router.put("/:id", auth, actualizarServicio);

router.delete("/:id", auth, eliminarServicio);

module.exports = router;