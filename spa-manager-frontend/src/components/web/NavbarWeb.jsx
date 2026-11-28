import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";

function NavbarWeb() {
    return (
        <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
            <div className="container">
                <Link className="navbar-brand fw-bold text-dark" to="/home">
                    💅 BELLA SPA
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSpa"
                    aria-controls="navbarSpa"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>

                <div className="collapse navbar-collapse" id="navbarSpa">
                    <ul className="navbar-nav ms-auto align-items-lg-center">
                        <li className="nav-item">
                            <Link className="nav-link" to="/home">
                                Inicio
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/servicios-web">
                                Servicios
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/disenos-web">
                                Diseños
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/reservar">
                                Reservar Cita
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/contacto">
                                Contacto
                            </Link>
                        </li>

                        <li className="nav-item ms-lg-3">
                            <a
                                className="btn btn-success btn-sm d-inline-flex align-items-center gap-2"
                                href="https://wa.me/573001234567"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaWhatsapp /> WhatsApp
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default NavbarWeb;
