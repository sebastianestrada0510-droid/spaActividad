import { useEffect, useState } from "react";
import NavbarLuxury from "../../components/web/NavbarLuxury";
import FooterLuxury from "../../components/web/FooterLuxury";
import WhatsAppButton from "../../components/web/WhatsAppButton";
import api from "../../api/axios";

function Disenos() {
    const [disenos, setDisenos] = useState([]);
    const [categoria, setCategoria] = useState("Todos");

    useEffect(() => {
        const cargar = async () => {
            try {
                const { data } = await api.get("/disenos");
                setDisenos(data || []);
            } catch (error) {
                console.error("Error cargando diseños", error);
            }
        };

        cargar();
    }, []);

    const categorias = ["Todos", "Clásicas", "Francesas", "Acrílicas", "Decoradas", "Temporales"];

    const disenosFiltrados =
        categoria === "Todos"
            ? disenos
            : disenos.filter((item) => (item.categoria || "").toLowerCase().includes(categoria.toLowerCase()));

    return (
        <div>
            <NavbarLuxury />
            <section className="container py-5">
                <h2 className="fw-bold mb-4" style={{ color: "#5A3D1E" }}>Explora nuestros diseños</h2>

                <div className="d-flex flex-wrap gap-2 mb-4">
                    {categorias.map((item) => (
                        <button
                            key={item}
                            type="button"
                            className={`btn btn-sm rounded-pill ${categoria === item ? "btn-dark" : "btn-outline-dark"}`}
                            onClick={() => setCategoria(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <div className="row g-4">
                    {disenosFiltrados.map((item) => (
                        <div key={item.id} className="col-md-3 col-sm-6">
                            <div className="card border-0 shadow-sm h-100 overflow-hidden">
                                <img
                                    src={item.imagen || "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=900"}
                                    alt={item.nombre}
                                    className="w-100"
                                    style={{ height: "260px", objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h6 className="fw-bold">{item.nombre}</h6>
                                    <small className="text-muted">{item.categoria || "Diseño premium"}</small>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            <FooterLuxury />
            <WhatsAppButton />
        </div>
    );
}

export default Disenos;
