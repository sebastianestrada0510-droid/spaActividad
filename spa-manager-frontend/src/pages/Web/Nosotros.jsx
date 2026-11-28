import NavbarLuxury from "../../components/web/NavbarLuxury";
import FooterLuxury from "../../components/web/FooterLuxury";
import WhatsAppButton from "../../components/web/WhatsAppButton";

function Nosotros() {
    return (
        <div>
            <NavbarLuxury />
            <section className="container py-5">
                <div className="row g-5 align-items-center">
                    <div className="col-lg-6">
                        <h2 className="fw-bold mb-3" style={{ color: "#5A3D1E" }}>Sobre Bella Spa</h2>
                        <p className="text-muted">
                            Somos un spa boutique enfocado en belleza, relajación y atención personalizada. Cada detalle está pensado para brindarte una experiencia premium y segura.
                        </p>
                        <p className="text-muted">
                            Desde diseños exclusivos y procedimientos de calidad hasta productos premium, nuestra misión es ayudarte a sentirte hermosa desde el primer minuto.
                        </p>
                    </div>
                    <div className="col-lg-6">
                        <img
                            src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200"
                            alt="Spa Bella Spa"
                            className="img-fluid rounded-4 shadow-sm"
                        />
                    </div>
                </div>
            </section>
            <FooterLuxury />
            <WhatsAppButton />
        </div>
    );
}

export default Nosotros;
