import { useEffect, useState } from "react";
import NavbarLuxury from "../../components/web/NavbarLuxury";
import FooterLuxury from "../../components/web/FooterLuxury";
import WhatsAppButton from "../../components/web/WhatsAppButton";
import api from "../../api/axios";

function Servicios() {
    const [servicios, setServicios] = useState([]);

    useEffect(() => {
        const cargar = async () => {
            try {
                const { data } = await api.get("/servicios");
                setServicios(data || []);
            } catch (error) {
                console.error("Error cargando servicios", error);
            }
        };

        cargar();
    }, []);

    return (
        <div>
            <NavbarLuxury />
            <section className="container py-5">
                <h2 className="text-center fw-bold mb-5" style={{ color: "#5A3D1E" }}>
                    Servicios premium
                </h2>
                <div className="row g-4">
                    {servicios.map((servicio) => (
                        <div key={servicio.id} className="col-md-4">
                            <div className="card border-0 shadow-sm h-100 overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1521590832167-7e3f7eb7081a?q=80&w=900"
                                    alt={servicio.nombre}
                                    className="w-100"
                                    style={{ height: "220px", objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h5 className="fw-bold">{servicio.nombre}</h5>
                                    <p className="text-muted">{servicio.descripcion || "Servicio premium"}</p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="fw-bold" style={{ color: "#C79A4B" }}>
                                            ${Number(servicio.precio || 0).toFixed(2)}
                                        </span>
                                        <span className="text-muted">{servicio.duracion || 60} min</span>
                                    </div>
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

export default Servicios;
