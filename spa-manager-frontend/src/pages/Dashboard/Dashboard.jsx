import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import api from "../../api/axios";

import {
    ResponsiveContainer,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    XAxis,
    YAxis,
    CartesianGrid,
    BarChart,
    Bar,
} from "recharts";

import {
    FaMoneyBillWave,
    FaCalendarAlt,
    FaChartLine,
    FaShoppingCart,
} from "react-icons/fa";

const defaultDashboard = {
    ventasPorMes: Array(12).fill(0),
    metodosPago: {},
    productosVendidos: {},
    serviciosVendidos: {},
    empleadosVentas: {},
    stockBajo: [],
    totalHoy: 0,
    totalMes: 0,
    totalAno: 0,
    totalVentas: 0,
    crecimientoMensual: 0,
    promedioVenta: 0,
    ticketPromedioCliente: 0,
};

function Dashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [fechaInicio, setFechaInicio] = useState(
        new Date(new Date().getFullYear(), new Date().getMonth(), 1)
    );
    const [fechaFin, setFechaFin] = useState(new Date());

    useEffect(() => {
        api.get("/dashboard", {
            params: {
                fechaInicio: fechaInicio?.toISOString?.(),
                fechaFin: fechaFin?.toISOString?.(),
            },
        })
            .then((response) => {
                setDashboard(response.data || defaultDashboard);
            })
            .catch((error) => {
                console.error(error);
                setDashboard(defaultDashboard);
            });
    }, [fechaInicio, fechaFin]);

    const safeDashboard = dashboard || defaultDashboard;

    const meses = [
        "Ene",
        "Feb",
        "Mar",
        "Abr",
        "May",
        "Jun",
        "Jul",
        "Ago",
        "Sep",
        "Oct",
        "Nov",
        "Dic",
    ];

    const ventasMesesData = (safeDashboard.ventasPorMes || Array(12).fill(0)).map(
        (total, index) => ({
            mes: meses[index],
            total: Number(total || 0),
        })
    );

    const metodosPagoData = Object.entries(safeDashboard.metodosPago || {}).map(
        ([name, value]) => ({
            name,
            value: Number(value || 0),
        })
    );

    const productosData = Object.entries(safeDashboard.productosVendidos || {})
        .map(([nombre, cantidad]) => ({
            nombre,
            cantidad: Number(cantidad || 0),
        }))
        .sort((a, b) => b.cantidad - a.cantidad)
        .slice(0, 5);

    const serviciosData = Object.entries(safeDashboard.serviciosVendidos || {})
        .map(([nombre, cantidad]) => ({
            nombre,
            cantidad: Number(cantidad || 0),
        }))
        .sort((a, b) => b.cantidad - a.cantidad)
        .slice(0, 5);

    const empleadosData = Object.entries(safeDashboard.empleadosVentas || {}).map(
        ([nombre, total]) => ({
            nombre,
            total: Number(total || 0),
        })
    );

    const COLORS = ["#7C3AED", "#14B8A6", "#F59E0B", "#F43F5E"];

    return (
        <div className="container-fluid p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="fw-bold">Dashboard</h1>
                    <p className="text-muted mb-0">Resumen general del negocio</p>
                </div>

                <div className="bg-white border rounded-3 px-3 py-2 shadow-sm d-flex align-items-center gap-2">
                    <FaCalendarAlt />

                    <DatePicker
                        selected={fechaInicio}
                        onChange={(date) => setFechaInicio(date)}
                        dateFormat="dd/MM/yyyy"
                        className="border-0"
                    />

                    <span>-</span>

                    <DatePicker
                        selected={fechaFin}
                        onChange={(date) => setFechaFin(date)}
                        dateFormat="dd/MM/yyyy"
                        className="border-0"
                    />
                </div>
            </div>

            <div className="row g-4 mb-4">
                <KpiCard
                    title="Ventas Hoy"
                    value={safeDashboard.totalHoy}
                    icon={<FaMoneyBillWave />}
                    color="#EDE9FE"
                />

                <KpiCard
                    title="Ventas Mes"
                    value={safeDashboard.totalMes}
                    icon={<FaCalendarAlt />}
                    color="#DBEAFE"
                />

                <KpiCard
                    title="Ventas Año"
                    value={safeDashboard.totalAno}
                    icon={<FaChartLine />}
                    color="#DCFCE7"
                />

                <KpiCard
                    title="Total Ventas"
                    value={safeDashboard.totalVentas}
                    icon={<FaShoppingCart />}
                    color="#FEF3C7"
                    money={false}
                />
            </div>

            <div className="row g-4 mb-4">
                <SmallKpi
                    title="Ventas"
                    value={`$${Number(safeDashboard.totalVentas || 0).toLocaleString()}`}
                />

                <SmallKpi
                    title="Crecimiento"
                    value={`${Number(safeDashboard.crecimientoMensual || 0).toFixed(1)}%`}
                />

                <SmallKpi
                    title="Promedio Venta"
                    value={`$${Number(safeDashboard.promedioVenta || 0).toLocaleString()}`}
                />

                <SmallKpi
                    title="Ticket Promedio"
                    value={`$${Number(safeDashboard.ticketPromedioCliente || 0).toLocaleString()}`}
                />
            </div>

            <div className="row g-4 mb-4">
                <div className="col-lg-8">
                    <Card>
                        <h5 className="fw-bold mb-4">Tendencia de Ventas</h5>

                        <ResponsiveContainer width="100%" height={350}>
                            <LineChart data={ventasMesesData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="mes" />
                                <YAxis />
                                <Tooltip />
                                <Line
                                    type="natural"
                                    dataKey="total"
                                    stroke="#7C3AED"
                                    strokeWidth={4}
                                    dot={false}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </Card>
                </div>

                <div className="col-lg-4">
                    <Card>
                        <h5 className="fw-bold mb-4">Métodos de Pago</h5>

                        <ResponsiveContainer width="100%" height={320}>
                            <PieChart>
                                <Pie
                                    data={metodosPagoData}
                                    dataKey="value"
                                    nameKey="name"
                                    innerRadius={70}
                                    outerRadius={110}
                                >
                                    {metodosPagoData.map((item, index) => (
                                        <Cell
                                            key={index}
                                            fill={COLORS[index % COLORS.length]}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </Card>
                </div>
            </div>

            <div className="row g-4 mb-4">
                <div className="col-lg-4">
                    <Card>
                        <h5>Top Productos</h5>
                        {productosData.map((item) => (
                            <div
                                key={item.nombre}
                                className="d-flex justify-content-between mb-3"
                            >
                                <span>{item.nombre}</span>
                                <strong>{item.cantidad}</strong>
                            </div>
                        ))}
                    </Card>
                </div>

                <div className="col-lg-4">
                    <Card>
                        <h5>Top Servicios</h5>
                        {serviciosData.map((item) => (
                            <div
                                key={item.nombre}
                                className="d-flex justify-content-between mb-3"
                            >
                                <span>{item.nombre}</span>
                                <strong>{item.cantidad}</strong>
                            </div>
                        ))}
                    </Card>
                </div>

                <div className="col-lg-4">
                    <Card>
                        <h5>Ventas por Empleado</h5>
                        <ResponsiveContainer width="100%" height={150}>
                            <BarChart layout="vertical" data={empleadosData} barSize={25}>
                                <XAxis type="number" />
                                <YAxis type="category" dataKey="nombre" />
                                <Tooltip />
                                <Bar dataKey="total" fill="#7C3AED" />
                            </BarChart>
                        </ResponsiveContainer>
                    </Card>
                </div>
            </div>

            <Card>
                <h5>🔥 Productos con Stock Bajo</h5>
                <div className="row">
                    {(safeDashboard.stockBajo || []).map((producto) => (
                        <div className="col-md-3 mb-3" key={producto.id}>
                            <div className="border rounded p-3">
                                <strong>{producto.nombre}</strong>
                                <div className="text-danger mt-2">
                                    Stock: {producto.stock}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
}

function Card({ children }) {
    return (
        <div className="card border-0 shadow rounded-4">
            <div className="card-body">{children}</div>
        </div>
    );
}

function SmallKpi({ title, value }) {
    return (
        <div className="col-lg-4">
            <div className="card border-0 shadow rounded-4">
                <div className="card-body">
                    <small className="text-muted">{title}</small>
                    <h3 className="fw-bold">{value}</h3>
                </div>
            </div>
        </div>
    );
}

function KpiCard({ title, value, icon, color, money = true }) {
    return (
        <div className="col-lg-3 col-md-6">
            <div className="card border-0 shadow rounded-4">
                <div className="card-body d-flex justify-content-between align-items-center">
                    <div>
                        <small className="text-muted">{title}</small>
                        <h2 className="fw-bold">
                            {money ? `$${Number(value).toLocaleString()}` : value}
                        </h2>
                    </div>

                    <div
                        className="rounded-circle d-flex align-items-center justify-content-center"
                        style={{
                            width: 60,
                            height: 60,
                            background: color,
                        }}
                    >
                        {icon}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
