const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
    crearCategoria,
    listarCategorias,
    obtenerCategoria,
    actualizarCategoria,
    eliminarCategoria,
} = require("../controllers/categorias.controller");

router.get("/", auth, listarCategorias);

router.get("/:id", auth, obtenerCategoria);

router.post("/", auth, crearCategoria);

router.put("/:id", auth, actualizarCategoria);

router.delete("/:id", auth, eliminarCategoria);

module.exports = router;