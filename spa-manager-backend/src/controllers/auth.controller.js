const prisma = require("../config/prisma");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { stack } = require("../app");

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const usuario = await prisma.usuario.findUnique({
            where: {
                email,
            },
        });

        if (!usuario) {
            return res.status(404).json({
                message: "Usuario no encontrado",
            });
        }

        const validPassword = await bcrypt.compare(
            password,
            usuario.password
        );

        if (!validPassword) {
            return res.status(401).json({
                message: "Contraseña incorrecta",
            });
        }

        const token = jwt.sign(
            {
                id: usuario.id,
                rol: usuario.rol,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "8h",
            }
        );

        res.json({
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol,
            },
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message,
            stack: error.stack
        });

    }
};

module.exports = {
    login,
};