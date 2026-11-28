import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import NavbarLuxury from "../../components/web/NavbarLuxury";
import FooterLuxury from "../../components/web/FooterLuxury";
import WhatsAppButton from "../../components/web/WhatsAppButton";
import api from "../../api/axios";

function ProductoDetalle() {
    const { id } = useParams();
    const [producto, setProducto] = useState(null);

    useEffect(() => {
        const cargar = async () => {
            try {
                const { data } = await api.get(`/productos/${id}`);
                setProducto(data);
            } catch (error) {
                console.error("Error cargando producto", error);
            }
        };

        cargar();
    }, [id]);

    if (!producto) {
        return (
            <div>
                <NavbarLuxury />
                <div className="container py-5 text-center">Cargando producto...</div>
                <FooterLuxury />
            </div>
        );
    }

    return (
        <div>
            <NavbarLuxury />
            <section className="container py-5">
                <div className="row g-5 align-items-center">
                    <div className="col-lg-6">
                        <div className="card border-0 shadow-sm p-3">
                            <img
                                src={producto.imagen || "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=900"}
                                alt={producto.nombre}
                                className="w-100 rounded"
                                style={{ height: "500px", objectFit: "cover" }}
                            />
                        </div>
                    </div>

                    <div className="col-lg-6">
                        <p className="text-uppercase mb-2" style={{ color: "#C79A4B", letterSpacing: "2px" }}>
                            Producto premium
                        </p>
                        <h2 className="fw-bold mb-3" style={{ color: "#5A3D1E" }}>{producto.nombre}</h2>
                        <h3 className="fw-bold mb-3" style={{ color: "#C79A4B" }}>
                            ${Number(producto.precio || 0).toFixed(2)}
                        </h3>
                        <p className="text-muted">{producto.descripcion || "Detalle del producto premium."}</p>

                        <div className="mb-4">
                            <strong>Inventario:</strong> {producto.stock ?? 0}
                        </div>

                        <div className="d-flex align-items-center gap-3 mb-4">
                            <label className="fw-bold">Cantidad</label>
                            <input type="number" min="1" defaultValue={1} className="form-control" style={{ maxWidth: "100px" }} />
                        </div>

                        <button className="btn btn-lg text-white" style={{ background: "#C79A4B" }}>
                            Agregar al carrito
                        </button>
                    </div>
                </div>
            </section>
            <FooterLuxury />
            <WhatsAppButton />
        </div>
    );
}

export default ProductoDetalle;
