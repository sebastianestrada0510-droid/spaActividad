import { useState } from "react";
import { Link } from "react-router-dom";
import NavbarLuxury from "../../components/web/NavbarLuxury";
import HeroLuxury from "../../components/web/HeroLuxury";
import WhatsAppButton from "../../components/web/WhatsAppButton";

const categories = ["Todos", "Clásicos", "Franceses", "Acrílicas", "Decoradas", "Temporales"];

const designs = [
    { id: 1, name: "Nude Glow", category: "Clásicos", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80" },
    { id: 2, name: "French Soft", category: "Franceses", image: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=900&q=80" },
    { id: 3, name: "Rose Charm", category: "Acrílicas", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80" },
    { id: 4, name: "Pearl Love", category: "Decoradas", image: "https://images.unsplash.com/photo-1580910051074-3eb6948869a9?auto=format&fit=crop&w=900&q=80" },
    { id: 5, name: "Pink Pop", category: "Temporales", image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80" },
];

const benefits = [
    { icon: "✦", title: "Productos premium", text: "Usamos marcas de alta calidad." },
    { icon: "◌", title: "Higiene garantizada", text: "Todo bajo protocolos seguros." },
    { icon: "♡", title: "Atención personalizada", text: "Diseños adaptados a tu estilo." },
    { icon: "✧", title: "Especialistas", text: "Con experiencia y detalle." },
];

function Home() {
    const [selected, setSelected] = useState("Todos");

    const filteredDesigns =
        selected === "Todos"
            ? designs
            : designs.filter((item) => item.category === selected);

    return (
        <div style={{ background: "#fdf7f9" }}>
            <NavbarLuxury />
            <HeroLuxury />

            <section className="container py-4" style={{ marginTop: "-6px" }}>
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3">
                    <h2 className="fw-bold m-0" style={{ color: "#1f1f1f", fontSize: "clamp(1.8rem, 2.2vw, 2.6rem)" }}>
                        Explora nuestros diseños
                    </h2>
                </div>

                <div className="d-flex flex-wrap gap-2 mb-4">
                    {categories.map((item) => (
                        <button
                            key={item}
                            type="button"
                            className={`btn btn-sm rounded-pill ${selected === item ? "btn-dark" : "btn-outline-dark"}`}
                            onClick={() => setSelected(item)}
                            style={{ padding: "0.55rem 1rem", fontSize: "0.76rem", letterSpacing: "0.08em", textTransform: "uppercase" }}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <div className="d-flex gap-3 overflow-auto pb-2" style={{ scrollbarWidth: "thin" }}>
                    {filteredDesigns.slice(0, 5).map((design) => (
                        <div key={design.id} style={{ minWidth: "180px", flex: "0 0 180px" }}>
                            <div className="card border-0 shadow-sm h-100 overflow-hidden" style={{ borderRadius: "18px" }}>
                                <img
                                    src={design.image}
                                    alt={design.name}
                                    loading="lazy"
                                    style={{ height: "200px", width: "100%", objectFit: "cover" }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="container py-5">
                <div className="row g-4 text-center">
                    {benefits.map((benefit) => (
                        <div key={benefit.title} className="col-md-3 col-sm-6">
                            <div className="card border-0 shadow-sm h-100 p-4" style={{ borderRadius: "22px" }}>
                                <div className="mb-3" style={{ fontSize: "2rem", color: "#E98AB8" }}>{benefit.icon}</div>
                                <h5 className="fw-bold mb-2">{benefit.title}</h5>
                                <small className="text-muted">{benefit.text}</small>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="container py-5">
                <div className="rounded-4 p-5" style={{ background: "linear-gradient(135deg, #f9dfe9 0%, #f3c7d8 100%)", minHeight: "220px" }}>
                    <div className="row align-items-center">
                        <div className="col-md-8">
                            <h2 className="fw-bold mb-2" style={{ color: "#1e1e1e" }}>¡Agenda tu cita hoy!</h2>
                            <p className="mb-0" style={{ color: "#333", fontSize: "1.1rem" }}>Déjate consentir por nuestras especialistas.</p>
                        </div>
                        <div className="col-md-4 text-md-end mt-3 mt-md-0">
                            <Link to="/reservar" className="btn btn-lg fw-bold text-white" style={{ background: "#E98AB8", borderRadius: "999px", padding: "12px 28px" }}>
                                Reserva ahora
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="container py-5">
                <div className="row g-4 align-items-start border-top pt-4">
                    <div className="col-md-3">
                        <div className="d-flex align-items-center gap-2 fw-bold" style={{ fontSize: "2rem", color: "#1f1f1f" }}>
                            <span style={{ color: "#E98AB8" }}>✦</span>
                            <span>Nailuxe</span>
                        </div>
                        <p className="text-muted mt-3 mb-0">Diseños únicos y atención premium para cada estilo.</p>
                    </div>
                    <div className="col-md-2">
                        <h6 className="fw-bold mb-3">Enlaces</h6>
                        <p className="mb-2 text-muted">Inicio</p>
                        <p className="mb-2 text-muted">Diseños</p>
                        <p className="mb-2 text-muted">Productos</p>
                        <p className="mb-0 text-muted">Servicios</p>
                    </div>
                    <div className="col-md-3">
                        <h6 className="fw-bold mb-3">Información</h6>
                        <p className="mb-2 text-muted">Nosotros</p>
                        <p className="mb-2 text-muted">Promociones</p>
                        <p className="mb-0 text-muted">Contacto</p>
                    </div>
                    <div className="col-md-4">
                        <h6 className="fw-bold mb-3">Contacto</h6>
                        <p className="mb-2 text-muted">+57 987 654 321</p>
                        <p className="mb-2 text-muted">hola@nailuxe.com</p>
                        <p className="mb-0 text-muted">Bogotá, Colombia</p>
                    </div>
                </div>
            </footer>

            <WhatsAppButton />
        </div>
    );
}

export default Home;
