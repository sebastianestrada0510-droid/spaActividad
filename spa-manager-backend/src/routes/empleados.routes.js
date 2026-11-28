const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
    crearEmpleado,
    listarEmpleados,
    obtenerEmpleado,
    actualizarEmpleado,
    eliminarEmpleado,
} = require("../controllers/empleados.controller");

router.get("/", auth, listarEmpleados);

router.get("/:id", auth, obtenerEmpleado);

router.post("/", auth, crearEmpleado);

router.put("/:id", auth, actualizarEmpleado);

router.delete("/:id", auth, eliminarEmpleado);

module.exports = router;