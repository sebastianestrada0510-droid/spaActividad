const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
    crearCita,
    listarCitas,
    obtenerCita,
    actualizarCita,
    eliminarCita,
} = require("../controllers/citas.controller");

router.get("/", auth, listarCitas);

router.get("/:id", auth, obtenerCita);

router.post("/", auth, crearCita);

router.put("/:id", auth, actualizarCita);

router.delete("/:id", auth, eliminarCita);

module.exports = router;