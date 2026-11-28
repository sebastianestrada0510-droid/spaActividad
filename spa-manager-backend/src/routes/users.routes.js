const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");

const {
    crearUsuario,
} = require("../controllers/users.controller");

router.post(
    "/",
    auth,
    authorize("SUPER_ADMIN"),
    crearUsuario
);

module.exports = router;