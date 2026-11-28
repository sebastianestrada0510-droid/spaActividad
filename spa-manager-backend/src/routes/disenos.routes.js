const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
    crearDiseno,
    listarDisenos,
    obtenerDiseno,
    actualizarDiseno,
    eliminarDiseno,
} = require("../controllers/disenos.controller");

router.get("/", auth, listarDisenos);

router.get("/:id", auth, obtenerDiseno);

router.post("/", auth, crearDiseno);

router.put("/:id", auth, actualizarDiseno);

router.delete("/:id", auth, eliminarDiseno);

module.exports = router;