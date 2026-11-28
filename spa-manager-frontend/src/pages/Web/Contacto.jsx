import NavbarLuxury from "../../components/web/NavbarLuxury";
import FooterLuxury from "../../components/web/FooterLuxury";
import WhatsAppButton from "../../components/web/WhatsAppButton";

function Contacto() {
    return (
        <div>
            <NavbarLuxury />
            <section className="container py-5">
                <div className="row g-5">
                    <div className="col-lg-6">
                        <h2 className="fw-bold mb-3" style={{ color: "#5A3D1E" }}>Contáctanos</h2>
                        <p className="text-muted">Estamos listos para ayudarte con reservas, pedidos y consultas personalizadas.</p>
                        <ul className="list-unstyled">
                            <li className="mb-2"><strong>Teléfono:</strong> +57 300 123 4567</li>
                            <li className="mb-2"><strong>Email:</strong> hola@bellaspa.com</li>
                            <li className="mb-2"><strong>Dirección:</strong> Medellín, Colombia</li>
                        </ul>
                    </div>
                    <div className="col-lg-6">
                        <div className="card border-0 shadow-sm p-4">
                            <div className="mb-3">
                                <label className="form-label">Nombre</label>
                                <input className="form-control" />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <input className="form-control" type="email" />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Mensaje</label>
                                <textarea className="form-control" rows="5" />
                            </div>
                            <button className="btn text-white" style={{ background: "#C79A4B" }}>Enviar mensaje</button>
                        </div>
                    </div>
                </div>
            </section>
            <FooterLuxury />
            <WhatsAppButton />
        </div>
    );
}

export default Contacto;
