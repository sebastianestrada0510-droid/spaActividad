import { useEffect, useMemo, useState } from "react";
import api from "../../api/axios";

const categorias = [
    "Todos",
    "Clásicas",
    "Francesas",
    "Acrílicas",
    "Decoradas",
    "Temporales",
];

function DisenosLuxury() {
    const [disenos, setDisenos] = useState([]);
    const [categoria, setCategoria] = useState("Todos");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const cargarDisenos = async () => {
            try {
                const { data } = await api.get("/disenos");
                setDisenos(data || []);
            } catch (error) {
                console.error("Error cargando diseños", error);
                setDisenos([]);
            } finally {
                setLoading(false);
            }
        };

        cargarDisenos();
    }, []);

    const disenosFiltrados = useMemo(() => {
        if (categoria === "Todos") return disenos;
        return disenos.filter((item) => {
            const nombre = (item.categoria || item.nombre || "").toLowerCase();
            return nombre.includes(categoria.toLowerCase());
        });
    }, [categoria, disenos]);

    return (
        <section className="container py-5">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
                <h2 className="fw-bold mb-3 mb-md-0" style={{ color: "#5A3D1E" }}>
                    Explora nuestros diseños
                </h2>
                <button className="btn btn-outline-dark rounded-pill">Ver más diseños</button>
            </div>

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

            {loading ? (
                <div className="text-center py-4">Cargando diseños...</div>
            ) : (
                <div className="row g-4">
                    {disenosFiltrados.map((item) => (
                        <div key={item.id} className="col-md-3 col-sm-6">
                            <div className="card border-0 shadow-sm h-100 overflow-hidden">
                                <img
                                    src={
                                        item.imagen ||
                                        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=900"
                                    }
                                    alt={item.nombre}
                                    style={{ height: "260px", objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h6 className="fw-bold mb-1">{item.nombre}</h6>
                                    <small className="text-muted d-block mb-2">{item.categoria || "Diseño"}</small>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="fw-bold" style={{ color: "#C79A4B" }}>
                                            ${Number(item.precio || 0).toFixed(2)}
                                        </span>
                                        <button className="btn btn-sm" style={{ background: "#F7D6D2", color: "#5A3D1E" }}>
                                            Ver
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default DisenosLuxury;
