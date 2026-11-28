const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const usersRoutes = require("./routes/users.routes");
const clientesRoutes = require("./routes/clientes.routes");
const empleadosRoutes = require("./routes/empleados.routes");
const citasRoutes = require("./routes/citas.routes");
const categoriasRoutes = require("./routes/categorias.routes");
const serviciosRoutes = require("./routes/servicios.routes");
const disenosRoutes = require("./routes/disenos.routes");
const productosRoutes = require("./routes/productos.routes");
const ventasRoutes = require("./routes/ventas.routes");
const cajaRoutes = require("./routes/caja.routes");
const dashboardRoutes = require("./routes/dashboard.routes");



const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/clientes", clientesRoutes);
app.use("/api/empleados", empleadosRoutes);
app.use("/api/citas", citasRoutes);
app.use("/api/categorias", categoriasRoutes);
app.use("/api/servicios", serviciosRoutes);
app.use("/api/disenos", disenosRoutes);
app.use("/api/productos", productosRoutes);
app.use("/api/ventas", ventasRoutes);
app.use("/api/caja", cajaRoutes);
app.use("/api/dashboard", dashboardRoutes);



app.get("/", (req, res) => {
    res.json({
        app: "Spa Manager API"
    });
});

module.exports = app;
