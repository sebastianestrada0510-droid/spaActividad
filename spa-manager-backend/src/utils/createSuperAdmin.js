const bcrypt = require("bcryptjs");
const prisma = require("../config/prisma");

async function createSuperAdmin() {
    const existe = await prisma.usuario.findUnique({
        where: {
            email: "admin@spa.com",
        },
    });

    if (existe) {
        console.log("Ya existe el Super Admin");
        process.exit();
    }

    const passwordHash = await bcrypt.hash(
        "Admin123*",
        10
    );

    await prisma.usuario.create({
        data: {
            nombre: "Super Admin",
            email: "admin@spa.com",
            password: passwordHash,
            rol: "SUPER_ADMIN",
        },
    });

    console.log("Super Admin creado");
    process.exit();
}

createSuperAdmin();