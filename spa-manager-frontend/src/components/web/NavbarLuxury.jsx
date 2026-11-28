import { Link } from "react-router-dom";

const navItems = [
    { label: "Inicio", to: "/" },
    { label: "Diseños", to: "/disenos" },
    { label: "Productos", to: "/productos" },
    { label: "Servicios", to: "/servicios" },
    { label: "Promociones", to: "/#promociones" },
    { label: "Nosotros", to: "/nosotros" },
    { label: "Contacto", to: "/contacto" },
];

function NavbarLuxury() {
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top" style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
            <div className="container px-3 px-lg-4">
                <Link className="navbar-brand fw-bold text-dark d-flex align-items-center gap-2" to="/" style={{ fontSize: "2rem", lineHeight: 1 }}>
                    <span style={{ fontSize: "1.6rem", color: "#E98AB8" }}>✦</span>
                    <span style={{ letterSpacing: "-0.04em" }}>Nailuxe</span>
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarLuxury"
                    aria-controls="navbarLuxury"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>

                <div className="collapse navbar-collapse" id="navbarLuxury">
                    <ul className="navbar-nav mx-auto align-items-center gap-lg-3">
                        {navItems.map((item) => (
                            <li key={item.label} className="nav-item">
                                <Link className="nav-link text-dark fw-medium" to={item.to} style={{ fontSize: "0.82rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <Link
                        to="/reservar"
                        className="btn btn-sm fw-bold"
                        style={{
                            background: "#E98AB8",
                            color: "#fff",
                            borderRadius: "999px",
                            padding: "11px 20px",
                            boxShadow: "0 8px 18px rgba(233, 138, 184, 0.35)",
                            fontSize: "0.75rem",
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                        }}
                    >
                        Reserva tu cita
                    </Link>
                </div>
            </div>
        </nav>
    );
}

export default NavbarLuxury;
