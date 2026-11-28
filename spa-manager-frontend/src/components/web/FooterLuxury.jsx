import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

function FooterLuxury() {
    return (
        <footer className="text-white py-5" style={{ background: "#111827" }}>
            <div className="container">
                <div className="row g-4">
                    <div className="col-lg-4">
                        <h4 className="fw-bold mb-3">BELLA SPA</h4>
                        <p className="text-light opacity-75 mb-0">
                            Experiencias premium de belleza y bienestar para resaltar tu estilo.
                        </p>
                    </div>

                    <div className="col-lg-2 col-md-4">
                        <h6 className="fw-bold mb-3">Nosotros</h6>
                        <p className="mb-1 text-light opacity-75">Diseños</p>
                        <p className="mb-1 text-light opacity-75">Productos</p>
                        <p className="mb-1 text-light opacity-75">Servicios</p>
                    </div>

                    <div className="col-lg-3 col-md-4">
                        <h6 className="fw-bold mb-3">Contacto</h6>
                        <p className="mb-1 text-light opacity-75">+57 300 123 4567</p>
                        <p className="mb-1 text-light opacity-75">hola@bellaspa.com</p>
                        <p className="mb-1 text-light opacity-75">Medellín, Colombia</p>
                    </div>

                    <div className="col-lg-3 col-md-4">
                        <h6 className="fw-bold mb-3">Horarios</h6>
                        <p className="mb-1 text-light opacity-75">Lun - Sáb: 9:00am - 7:00pm</p>
                        <p className="mb-1 text-light opacity-75">Dom: 10:00am - 4:00pm</p>
                        <div className="d-flex gap-3 mt-3">
                            <FaInstagram />
                            <FaFacebookF />
                            <FaWhatsapp />
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default FooterLuxury;
