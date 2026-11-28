import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import NavbarLuxury from "../../components/web/NavbarLuxury";
import FooterLuxury from "../../components/web/FooterLuxury";
import WhatsAppButton from "../../components/web/WhatsAppButton";
import api from "../../api/axios";

const categorias = ["Todas", "Manicura", "Pedicura", "Spa", "Uñas", "Accesorios"];

function Productos() {
    const [productos, setProductos] = useState([]);
    const [categoria, setCategoria] = useState("Todas");
    const [precio, setPrecio] = useState("all");

    useEffect(() => {
        const cargar = async () => {
            try {
                const { data } = await api.get("/productos");
                setProductos(data || []);
            } catch (error) {
                console.error("Error cargando productos", error);
            }
        };

        cargar();
    }, []);

    const filtrados = useMemo(() => {
        return productos.filter((producto) => {
            const okCategoria =
                categoria === "Todas" ||
                (producto.nombre || "").toLowerCase().includes(categoria.toLowerCase());

            const okPrecio =
                precio === "all" ||
                (precio === "lt50" && Number(producto.precio) < 50) ||
                (precio === "50to100" && Number(producto.precio) >= 50 && Number(producto.precio) <= 100) ||
                (precio === "gt100" && Number(producto.precio) > 100);

            return okCategoria && okPrecio;
        });
    }, [categoria, precio, productos]);

    return (
        <div>
            <NavbarLuxury />
            <section className="container py-5">
                <div className="row g-4">
                    <aside className="col-lg-3">
                        <div className="card border-0 shadow-sm p-3">
                            <h5 className="fw-bold mb-3" style={{ color: "#5A3D1E" }}>Categorías</h5>
                            <div className="d-flex flex-column gap-2">
                                {categorias.map((item) => (
                                    <button
                                        key={item}
                                        type="button"
                                        className={`btn btn-sm text-start ${categoria === item ? "btn-dark" : "btn-outline-secondary"}`}
                                        onClick={() => setCategoria(item)}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>

                            <h6 className="fw-bold mt-4" style={{ color: "#5A3D1E" }}>Precio</h6>
                            <select className="form-select" value={precio} onChange={(e) => setPrecio(e.target.value)}>
                                <option value="all">Todos</option>
                                <option value="lt50">Menor a $50</option>
                                <option value="50to100">$50 - $100</option>
                                <option value="gt100">Mayor a $100</option>
                            </select>
                        </div>
                    </aside>

                    <div className="col-lg-9">
                        <div className="row g-4">
                            {filtrados.map((producto) => (
                                <div key={producto.id} className="col-md-4 col-sm-6">
                                    <div className="card border-0 shadow-sm h-100 overflow-hidden">
                                        <Link to={`/productos/${producto.id}`}>
                                            <img
                                                src={producto.imagen || "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=900"}
                                                alt={producto.nombre}
                                                className="w-100"
                                                style={{ height: "240px", objectFit: "cover" }}
                                            />
                                        </Link>
                                        <div className="card-body">
                                            <h6 className="fw-bold mb-1">{producto.nombre}</h6>
                                            <small className="text-muted d-block mb-2">{producto.descripcion || "Producto premium"}</small>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <span className="fw-bold" style={{ color: "#C79A4B" }}>
                                                    ${Number(producto.precio || 0).toFixed(2)}
                                                </span>
                                                <button className="btn btn-sm text-white" style={{ background: "#C79A4B" }}>
                                                    Agregar
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            <FooterLuxury />
            <WhatsAppButton />
        </div>
    );
}

export default Productos;
