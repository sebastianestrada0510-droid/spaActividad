import { useState } from "react";
import NavbarLuxury from "../../components/web/NavbarLuxury";
import FooterLuxury from "../../components/web/FooterLuxury";
import WhatsAppButton from "../../components/web/WhatsAppButton";
import api from "../../api/axios";

function Reservar() {
    const [form, setForm] = useState({
        nombre: "",
        telefono: "",
        email: "",
        fecha: "",
        servicioId: "",
        observaciones: "",
    });
    const [mensaje, setMensaje] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post("/citas", {
                cliente: { nombre: form.nombre, telefono: form.telefono, email: form.email },
                fecha: form.fecha,
                servicioId: Number(form.servicioId),
                observaciones: form.observaciones,
            });
            setMensaje("Tu cita fue registrada con éxito.");
            setForm({ nombre: "", telefono: "", email: "", fecha: "", servicioId: "", observaciones: "" });
        } catch (error) {
            console.error("Error registrando cita", error);
            setMensaje("No pudimos registrar la cita en este momento.");
        }
    };

    return (
        <div>
            <NavbarLuxury />
            <section className="container py-5">
                <div className="row g-5 align-items-center">
                    <div className="col-lg-5">
                        <h2 className="fw-bold mb-3" style={{ color: "#5A3D1E" }}>Reserva tu cita</h2>
                        <p className="text-muted">
                            Completa tus datos y te contactaremos para confirmar tu atención personalizada.
                        </p>
                        <div className="card border-0 shadow-sm p-4">
                            <p className="mb-1"><strong>Horario:</strong> Lunes a Sábado</p>
                            <p className="mb-1"><strong>Atención:</strong> 9:00 AM - 7:00 PM</p>
                            <p className="mb-0"><strong>Ubicación:</strong> Medellín, Colombia</p>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <form onSubmit={handleSubmit} className="card border-0 shadow-sm p-4">
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label">Nombre</label>
                                    <input className="form-control" name="nombre" value={form.nombre} onChange={handleChange} required />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Teléfono</label>
                                    <input className="form-control" name="telefono" value={form.telefono} onChange={handleChange} required />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Email</label>
                                    <input className="form-control" type="email" name="email" value={form.email} onChange={handleChange} required />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Fecha</label>
                                    <input className="form-control" type="date" name="fecha" value={form.fecha} onChange={handleChange} required />
                                </div>
                                <div className="col-12">
                                    <label className="form-label">Servicio</label>
                                    <select className="form-select" name="servicioId" value={form.servicioId} onChange={handleChange} required>
                                        <option value="">Selecciona un servicio</option>
                                        <option value="1">Manicura</option>
                                        <option value="2">Pedicura</option>
                                        <option value="3">Spa premium</option>
                                    </select>
                                </div>
                                <div className="col-12">
                                    <label className="form-label">Observaciones</label>
                                    <textarea className="form-control" name="observaciones" rows="4" value={form.observaciones} onChange={handleChange} />
                                </div>
                            </div>

                            {mensaje && <div className="alert alert-success mt-3">{mensaje}</div>}

                            <button type="submit" className="btn btn-lg mt-4 text-white" style={{ background: "#C79A4B" }}>
                                Confirmar cita
                            </button>
                        </form>
                    </div>
                </div>
            </section>
            <FooterLuxury />
            <WhatsAppButton />
        </div>
    );
}

export default Reservar;
