const prisma = require("../config/prisma");
const bcrypt = require("bcryptjs");

const crearUsuario = async (req, res) => {
    try {
        const {
            nombre,
            email,
            password,
            rol,
        } = req.body;

        const existe = await prisma.usuario.findUnique({
            where: { email },
        });

        if (existe) {
            return res.status(400).json({
                message: "El usuario ya existe",
            });
        }

        const hash = await bcrypt.hash(password, 10);

        const usuario = await prisma.usuario.create({
            data: {
                nombre,
                email,
                password: hash,
                rol,
            },
        });

        res.status(201).json(usuario);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    crearUsuario,
};