const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
    obtenerDashboard,
} = require("../controllers/dashboard.controller");

router.get("/", auth, obtenerDashboard);

module.exports = router;