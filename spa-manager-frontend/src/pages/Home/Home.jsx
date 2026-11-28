import { Link } from "react-router-dom";
import {
    FaWhatsapp,
    FaMapMarkerAlt,
    FaStar,
    FaClock,
    FaSpa,
} from "react-icons/fa";

import NavbarWeb from "../../components/web/NavbarWeb";
import HeroLuxury from "../../components/web/HeroLuxury";

const servicios = [
    { icon: "💅", title: "Manicura", text: "Cuidado y brillo con acabados impecables." },
    { icon: "✨", title: "Semipermanente", text: "Durabilidad y finura para cada estilo." },
    { icon: "🎨", title: "Nail Art", text: "Diseños únicos y personalizados." },
    { icon: "🦶", title: "Pedicura", text: "Relajación con atención profesional." },
    { icon: "💎", title: "Spa Premium", text: "Experiencia de bienestar total." },
];

const fotos = [1, 2, 3, 4];

const beneficios = [
    { icon: <FaStar size={32} color="#C79A4B" />, title: "Atención Premium" },
    { icon: <FaSpa size={32} color="#C79A4B" />, title: "Productos de Calidad" },
    { icon: <FaClock size={32} color="#C79A4B" />, title: "Horarios Flexibles" },
];

function Home() {
    return (
        <div>
            <NavbarWeb />
            <HeroLuxury />

            <section
                className="py-5"
                style={{
                    background: "#F8F5F1",
                }}
            >
                <div className="container">
                    <h2
                        className="text-center mb-5 fw-bold"
                        style={{
                            color: "#5A3D1E",
                        }}
                    >
                        NUESTROS SERVICIOS
                    </h2>

                    <div className="row g-4 text-center">
                        {servicios.map((servicio) => (
                            <div key={servicio.title} className="col-md-2 col-sm-4 col-6">
                                <div className="card border-0 shadow-sm h-100 p-3">
                                    <div className="fs-2 mb-2">{servicio.icon}</div>
                                    <h6 className="fw-bold mb-2">{servicio.title}</h6>
                                    <small className="text-muted">{servicio.text}</small>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="container py-5">
                <h2 className="text-center fw-bold mb-5" style={{ color: "#5A3D1E" }}>
                    DISEÑOS DESTACADOS
                </h2>

                <div className="row g-4">
                    {fotos.map((item) => (
                        <div key={item} className="col-md-3 col-sm-6">
                            <div
                                className="rounded shadow-sm"
                                style={{
                                    height: "260px",
                                    background:
                                        "linear-gradient(135deg, #f8d8dc, #e9d5ff, #dbeafe)",
                                }}
                            />
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-5" style={{ background: "#fffaf5" }}>
                <div className="container">
                    <h2 className="text-center fw-bold mb-5" style={{ color: "#5A3D1E" }}>
                        ¿POR QUÉ ELEGIRNOS?
                    </h2>

                    <div className="row g-4 text-center">
                        {beneficios.map((beneficio) => (
                            <div key={beneficio.title} className="col-md-4">
                                <div className="card border-0 shadow-sm h-100 p-4">
                                    <div className="mb-3">{beneficio.icon}</div>
                                    <h5>{beneficio.title}</h5>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="container py-5">
                <div className="row align-items-center g-5">
                    <div className="col-lg-6">
                        <h2 className="fw-bold mb-3" style={{ color: "#5A3D1E" }}>
                            Belleza para cada momento
                        </h2>
                        <p className="text-muted">
                            En BELLA SPA combinamos estilo, precisión y calma para ofrecerte una experiencia inolvidable.
                            Cada detalle está pensado para que te sientas renovada y con confianza.
                        </p>
                        <Link className="btn btn-lg mt-3" to="/reservar" style={{ background: "#C79A4B", color: "#fff" }}>
                            AGENDAR CITA
                        </Link>
                    </div>

                    <div className="col-lg-6">
                        <div className="rounded shadow-lg p-4" style={{ background: "#F8F5F1" }}>
                            <div className="d-flex align-items-center gap-3 mb-3">
                                <FaWhatsapp size={30} color="#25D366" />
                                <div>
                                    <strong>WhatsApp</strong>
                                    <div>+57 300 123 4567</div>
                                </div>
                            </div>

                            <div className="d-flex align-items-center gap-3 mb-3">
                                <FaMapMarkerAlt size={30} color="#C79A4B" />
                                <div>
                                    <strong>Ubicación</strong>
                                    <div>Medellín, Colombia</div>
                                </div>
                            </div>

                            <div className="d-flex align-items-center gap-3">
                                <FaStar size={30} color="#F4B740" />
                                <div>
                                    <strong>Calidad</strong>
                                    <div>Clientes satisfechas con experiencia premium.</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <footer
                className="text-white text-center p-5"
                style={{
                    background: "#111827",
                }}
            >
                <h4 className="fw-bold mb-3">BELLA SPA</h4>
                <p className="mb-2">
                    <FaWhatsapp className="me-2" />
                    WhatsApp
                </p>
                <p className="mb-0">
                    <FaMapMarkerAlt className="me-2" />
                    Medellín
                </p>
            </footer>
        </div>
    );
}

export default Home;
