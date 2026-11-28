const prisma = require("../config/prisma");

const obtenerDashboard = async (req, res) => {
    try {
        const hoy = new Date();
        const yearActual = hoy.getFullYear();
        const mesActual = hoy.getMonth();

        const inicioDia = new Date(yearActual, mesActual, hoy.getDate());
        const finDia = new Date(yearActual, mesActual, hoy.getDate() + 1);
        const inicioMes = new Date(yearActual, mesActual, 1);
        const inicioAno = new Date(yearActual, 0, 1);

        const ventas = await prisma.venta.findMany({
            include: {
                cliente: true,
                empleado: true,
                detalles: {
                    include: {
                        producto: true,
                        servicio: true,
                    },
                },
            },
            orderBy: {
                fecha: "desc",
            },
        });

        const totalClientes = await prisma.cliente.count();
        const totalEmpleados = await prisma.empleado.count();
        const totalProductos = await prisma.producto.count();
        const totalServicios = await prisma.servicio.count();
        const totalCitas = await prisma.cita.count();

        const totalHoy = ventas
            .filter((venta) => {
                const fecha = new Date(venta.fecha);
                return fecha >= inicioDia && fecha < finDia;
            })
            .reduce((acc, venta) => acc + Number(venta.total), 0);

        const totalMes = ventas
            .filter((venta) => {
                const fecha = new Date(venta.fecha);
                return fecha >= inicioMes && fecha < new Date(yearActual, mesActual + 1, 1);
            })
            .reduce((acc, venta) => acc + Number(venta.total), 0);

        const totalAno = ventas
            .filter((venta) => {
                const fecha = new Date(venta.fecha);
                return fecha >= inicioAno;
            })
            .reduce((acc, venta) => acc + Number(venta.total), 0);

        const totalVentas = ventas.length;
        const ingresosVentas = ventas.reduce((acc, venta) => acc + Number(venta.total), 0);

        const ventasPorMes = Array.from({ length: 12 }, (_, index) => {
            const inicio = new Date(yearActual, index, 1);
            const fin = new Date(yearActual, index + 1, 1);

            return ventas
                .filter((venta) => {
                    const fecha = new Date(venta.fecha);
                    return fecha >= inicio && fecha < fin;
                })
                .reduce((acc, venta) => acc + Number(venta.total), 0);
        });

        const metodosPago = {};
        ventas.forEach((venta) => {
            const nombre = venta.metodoPago || "SIN_DEFINIR";
            metodosPago[nombre] = (metodosPago[nombre] || 0) + 1;
        });

        const productosVendidos = {};
        const serviciosVendidos = {};
        const empleadosVentas = {};

        ventas.forEach((venta) => {
            const nombreEmpleado = venta.empleado?.nombre || "Sin empleado";
            empleadosVentas[nombreEmpleado] = (empleadosVentas[nombreEmpleado] || 0) + Number(venta.total);

            venta.detalles.forEach((detalle) => {
                if (detalle.producto) {
                    productosVendidos[detalle.producto.nombre] = (productosVendidos[detalle.producto.nombre] || 0) + detalle.cantidad;
                }

                if (detalle.servicio) {
                    serviciosVendidos[detalle.servicio.nombre] = (serviciosVendidos[detalle.servicio.nombre] || 0) + detalle.cantidad;
                }
            });
        });

        const ingresoCaja = await prisma.movimientoCaja.aggregate({
            _sum: { valor: true },
            where: { tipo: "INGRESO" },
        });

        const egresosCaja = await prisma.movimientoCaja.aggregate({
            _sum: { valor: true },
            where: { tipo: "EGRESO" },
        });

        const citasHoy = await prisma.cita.count({
            where: {
                fecha: {
                    gte: inicioDia,
                    lt: finDia,
                },
            },
        });

        const proximasCitas = await prisma.cita.findMany({
            where: {
                fecha: {
                    gte: hoy,
                },
            },
            include: {
                cliente: true,
                empleado: true,
                servicio: true,
            },
            orderBy: {
                fecha: "asc",
            },
            take: 5,
        });

        const stockBajo = await prisma.producto.findMany({
            where: {
                activo: true,
                stock: {
                    lte: 5,
                },
            },
            orderBy: {
                stock: "asc",
            },
            take: 8,
        });

        const ventasMesAnterior = ventas
            .filter((venta) => {
                const fecha = new Date(venta.fecha);
                const inicioMesAnterior = new Date(yearActual, mesActual - 1, 1);
                const finMesAnterior = new Date(yearActual, mesActual, 1);
                return fecha >= inicioMesAnterior && fecha < finMesAnterior;
            })
            .reduce((acc, venta) => acc + Number(venta.total), 0);

        const crecimientoMensual =
            ventasMesAnterior === 0
                ? (totalMes === 0 ? 0 : 100)
                : ((totalMes - ventasMesAnterior) / ventasMesAnterior) * 100;

        const promedioVenta = totalVentas > 0 ? ingresosVentas / totalVentas : 0;
        const ticketPromedioCliente = ventas.length > 0 ? ingresosVentas / ventas.filter((venta) => venta.clienteId).length : 0;

        res.json({
            clientes: totalClientes,
            empleados: totalEmpleados,
            productos: totalProductos,
            servicios: totalServicios,
            citas: totalCitas,
            ventas: totalVentas,
            totalHoy,
            totalMes,
            totalAno,
            totalVentas,
            ingresosVentas,
            ventasPorMes,
            metodosPago,
            productosVendidos,
            serviciosVendidos,
            empleadosVentas,
            stockBajo,
            crecimientoMensual,
            promedioVenta,
            ticketPromedioCliente,
            ingresosCaja: Number(ingresoCaja._sum.valor || 0),
            egresosCaja: Number(egresosCaja._sum.valor || 0),
            balance: Number(ingresoCaja._sum.valor || 0) - Number(egresosCaja._sum.valor || 0),
            ventasMes: totalMes,
            citasHoy,
            proximasCitas,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    obtenerDashboard,
};