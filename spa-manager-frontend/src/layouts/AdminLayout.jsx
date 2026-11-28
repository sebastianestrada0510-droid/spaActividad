import { Link, Outlet } from "react-router-dom";

function AdminLayout() {
    return (
        <div className="d-flex">

            <div
                className="bg-dark text-white p-3"
                style={{
                    width: "250px",
                    minHeight: "100vh",
                }}
            >
                <h2>Manager</h2>

                <hr />

                <Link
                    to="/dashboard"
                    className="d-block text-white mb-3"
                >
                    Dashboard
                </Link>

                <Link
                    to="/clientes"
                    className="d-block text-white mb-3"
                >
                    Clientes
                </Link>

                <Link
                    to="/empleados"
                    className="d-block text-white mb-3"
                >
                    Empleados
                </Link>

                <Link
                    to="/categorias"
                    className="d-block text-white mb-3"
                >
                    Categorías
                </Link>

                <Link
                    to="/servicios"
                    className="d-block text-white mb-3"
                >
                    Servicios
                </Link>

                <Link
                    to="/citas"
                    className="d-block text-white mb-3"
                >
                    Citas
                </Link>

                <Link
                    to="/productos"
                    className="d-block text-white mb-3"
                >
                    Productos
                </Link>

                <Link
                    to="/ventas"
                    className="d-block text-white mb-3"
                >
                    Ventas
                </Link>

                <Link
                    to="/caja"
                    className="d-block text-white mb-3"
                >
                    Caja
                </Link>
                <Link
                    to="/disenos"
                    className="d-block text-white mb-2"
                >
                    Diseños
                </Link>

                <Link
                    to="/ventas-pos"
                    className="d-block text-white mb-2"
                >
                    Punto de Venta
                </Link>

                <button
                    className="btn btn-danger mt-4"
                    onClick={() => {
                        localStorage.removeItem("token");
                        window.location.href = "/";
                    }}
                >
                    Cerrar Sesión
                </button>
            </div>

            <div
                className="p-4 flex-grow-1"
                style={{
                    minHeight: "100vh",
                }}
            >
                <Outlet />
            </div>

        </div>
    );
}

export default AdminLayout;