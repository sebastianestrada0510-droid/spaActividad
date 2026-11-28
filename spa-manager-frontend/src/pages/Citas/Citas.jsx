import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import api from "../../api/axios";

function Citas() {
    const [citas, setCitas] = useState([]);

    const [clientes, setClientes] = useState([]);
    const [empleados, setEmpleados] = useState([]);
    const [servicios, setServicios] = useState([]);

    const [editando, setEditando] = useState(null);

    const [form, setForm] = useState({
        fecha: "",
        estado: "PENDIENTE",
        observaciones: "",
        clienteId: "",
        empleadoId: "",
        servicioId: "",
    });

    useEffect(() => {
        cargarCitas();
        cargarClientes();
        cargarEmpleados();
        cargarServicios();
    }, []);

    const cargarCitas = async () => {
        try {
            const { data } = await api.get("/citas");
            setCitas(data);
        } catch (error) {
            console.error(error);
        }
    };

    const cargarClientes = async () => {
        const { data } = await api.get("/clientes");
        setClientes(data);
    };

    const cargarEmpleados = async () => {
        const { data } = await api.get("/empleados");
        setEmpleados(data);
    };

    const cargarServicios = async () => {
        const { data } = await api.get("/servicios");
        setServicios(data);
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const limpiarFormulario = () => {
        setForm({
            fecha: "",
            estado: "PENDIENTE",
            observaciones: "",
            clienteId: "",
            empleadoId: "",
            servicioId: "",
        });

        setEditando(null);
    };

    const guardarCita = async (e) => {
        e.preventDefault();

        try {
            const data = {
                ...form,
                clienteId: Number(form.clienteId),
                empleadoId: Number(form.empleadoId),
                servicioId: Number(form.servicioId),
            };

            if (editando) {
                await api.put(
                    `/citas/${editando}`,
                    data
                );

                Swal.fire(
                    "Actualizada",
                    "Cita actualizada correctamente",
                    "success"
                );
            } else {
                await api.post(
                    "/citas",
                    data
                );

                Swal.fire(
                    "Creada",
                    "Cita creada correctamente",
                    "success"
                );
            }

            limpiarFormulario();
            cargarCitas();

        } catch (error) {
            Swal.fire(
                "Error",
                error.response?.data?.message ||
                "Error al guardar",
                "error"
            );
        }
    };

    const editarCita = (cita) => {
        setEditando(cita.id);

        setForm({
            fecha: cita.fecha
                ? cita.fecha.slice(0, 16)
                : "",
            estado: cita.estado,
            observaciones:
                cita.observaciones || "",
            clienteId: cita.clienteId,
            empleadoId: cita.empleadoId,
            servicioId: cita.servicioId,
        });
    };

    const eliminarCita = async (id) => {
        const result = await Swal.fire({
            title: "¿Eliminar cita?",
            icon: "warning",
            showCancelButton: true,
        });

        if (!result.isConfirmed) return;

        try {
            await api.delete(`/citas/${id}`);

            Swal.fire(
                "Eliminada",
                "Cita eliminada correctamente",
                "success"
            );

            cargarCitas();

        } catch (error) {
            Swal.fire(
                "Error",
                "No se pudo eliminar",
                "error"
            );
        }
    };

    return (
        <div>
            <h1 className="mb-4">
                Gestión de Citas
            </h1>

            <div className="card mb-4">
                <div className="card-body">

                    <form onSubmit={guardarCita}>

                        <div className="row">

                            <div className="col-md-4 mb-3">
                                <select
                                    name="clienteId"
                                    className="form-select"
                                    value={form.clienteId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">
                                        Seleccione Cliente
                                    </option>

                                    {clientes.map((cliente) => (
                                        <option
                                            key={cliente.id}
                                            value={cliente.id}
                                        >
                                            {cliente.nombre}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-4 mb-3">
                                <select
                                    name="empleadoId"
                                    className="form-select"
                                    value={form.empleadoId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">
                                        Seleccione Empleado
                                    </option>

                                    {empleados.map(
                                        (empleado) => (
                                            <option
                                                key={empleado.id}
                                                value={empleado.id}
                                            >
                                                {empleado.nombre}
                                            </option>
                                        )
                                    )}
                                </select>
                            </div>

                            <div className="col-md-4 mb-3">
                                <select
                                    name="servicioId"
                                    className="form-select"
                                    value={form.servicioId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">
                                        Seleccione Servicio
                                    </option>

                                    {servicios.map(
                                        (servicio) => (
                                            <option
                                                key={servicio.id}
                                                value={servicio.id}
                                            >
                                                {servicio.nombre}
                                            </option>
                                        )
                                    )}
                                </select>
                            </div>

                        </div>

                        <div className="row">

                            <div className="col-md-3 mb-3">
                                <input
                                    type="datetime-local"
                                    className="form-control"
                                    name="fecha"
                                    value={form.fecha}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-3 mb-3">
                                <select
                                    name="estado"
                                    className="form-select"
                                    value={form.estado}
                                    onChange={handleChange}
                                >
                                    <option value="PENDIENTE">
                                        PENDIENTE
                                    </option>

                                    <option value="CONFIRMADA">
                                        CONFIRMADA
                                    </option>

                                    <option value="CANCELADA">
                                        CANCELADA
                                    </option>

                                    <option value="FINALIZADA">
                                        FINALIZADA
                                    </option>
                                </select>
                            </div>

                            <div className="col-md-6 mb-3">
                                <input
                                    type="text"
                                    className="form-control"
                                    name="observaciones"
                                    placeholder="Observaciones"
                                    value={form.observaciones}
                                    onChange={handleChange}
                                />
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary me-2"
                        >
                            {editando
                                ? "Actualizar"
                                : "Crear Cita"}
                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={limpiarFormulario}
                        >
                            Limpiar
                        </button>

                    </form>

                </div>
            </div>

            <div className="card">
                <div className="card-body">

                    <table className="table table-striped">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Cliente</th>
                                <th>Empleado</th>
                                <th>Servicio</th>
                                <th>Fecha</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>

                            {citas.map((cita) => (
                                <tr key={cita.id}>
                                    <td>{cita.id}</td>

                                    <td>
                                        {cita.cliente?.nombre}
                                    </td>

                                    <td>
                                        {cita.empleado?.nombre}
                                    </td>

                                    <td>
                                        {cita.servicio?.nombre}
                                    </td>

                                    <td>
                                        {new Date(
                                            cita.fecha
                                        ).toLocaleString()}
                                    </td>

                                    <td>{cita.estado}</td>

                                    <td>
                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() =>
                                                editarCita(cita)
                                            }
                                        >
                                            Editar
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                eliminarCita(cita.id)
                                            }
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))}

                        </tbody>

                    </table>

                </div>
            </div>
        </div>
    );
}

export default Citas;