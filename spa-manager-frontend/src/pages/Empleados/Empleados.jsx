import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import api from "../../api/axios";

function Empleados() {
    const [empleados, setEmpleados] = useState([]);

    const [form, setForm] = useState({
        nombre: "",
        telefono: "",
        email: "",
        porcentajeComision: "",
    });

    const [editando, setEditando] = useState(null);

    const cargarEmpleados = async () => {
        try {
            const response = await api.get("/empleados");
            setEmpleados(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        api.get("/empleados")
            .then((response) => setEmpleados(response.data))
            .catch((error) => console.error(error));
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const limpiarFormulario = () => {
        setForm({
            nombre: "",
            telefono: "",
            email: "",
            porcentajeComision: "",
        });

        setEditando(null);
    };

    const guardarEmpleado = async (e) => {
        e.preventDefault();

        try {
            const datosEmpleado = {
                ...form,
                porcentajeComision: Number(form.porcentajeComision),
            };

            if (editando) {
                await api.put(
                    `/empleados/${editando}`,
                    datosEmpleado
                );

                Swal.fire(
                    "Actualizado",
                    "Empleado actualizado correctamente",
                    "success"
                );
            } else {
                await api.post(
                    "/empleados",
                    datosEmpleado
                );

                Swal.fire(
                    "Creado",
                    "Empleado creado correctamente",
                    "success"
                );
            }

            limpiarFormulario();
            cargarEmpleados();

        } catch (error) {
            Swal.fire(
                "Error",
                error.response?.data?.message ||
                "Error al guardar",
                "error"
            );
        }
    };
    const editarEmpleado = (empleado) => {
        setEditando(empleado.id);

        setForm({
            nombre: empleado.nombre || "",
            telefono: empleado.telefono || "",
            email: empleado.email || "",
            porcentajeComision:
                empleado.porcentajeComision ?? "",
        });
    };

    const eliminarEmpleado = async (id) => {
        const result = await Swal.fire({
            title: "¿Eliminar empleado?",
            text: "Esta acción no se puede deshacer",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Eliminar",
        });

        if (!result.isConfirmed) return;

        try {
            await api.delete(`/empleados/${id}`);

            Swal.fire(
                "Eliminado",
                "Empleado eliminado correctamente",
                "success"
            );

            cargarEmpleados();

        } catch {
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
                Gestión De Empleados
            </h1>

            <div className="card mb-4">
                <div className="card-body">

                    <form onSubmit={guardarEmpleado}>
                        <div className="row">

                            <div className="col-md-3 mb-3">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Nombre"
                                    name="nombre"
                                    value={form.nombre}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-3 mb-3">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Teléfono"
                                    name="telefono"
                                    value={form.telefono}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-3 mb-3">
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-3 mb-3">
                                <input
                                    type="number"
                                    className="form-control"
                                    placeholder="Porcentaje de comisión"
                                    name="porcentajeComision"
                                    value={form.porcentajeComision}
                                    onChange={handleChange}
                                    min="0"
                                    max="100"
                                    step="0.01"
                                    required
                                />
                            </div>

                        </div>

                        <button
                            className="btn btn-primary me-2"
                            type="submit"
                        >
                            {editando
                                ? "Actualizar"
                                : "Crear Empleado"}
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
                                <th>Nombre</th>
                                <th>Teléfono</th>
                                <th>Email</th>
                                <th>Comisión</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {empleados.map((empleado) => (
                                <tr key={empleado.id}>
                                    <td>{empleado.id}</td>
                                    <td>{empleado.nombre}</td>
                                    <td>{empleado.telefono}</td>
                                    <td>{empleado.email}</td>
                                    <td>{empleado.porcentajeComision}%</td>

                                    <td>
                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() =>
                                                editarEmpleado(empleado)
                                            }
                                        >
                                            Editar
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                eliminarEmpleado(
                                                    empleado.id
                                                )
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

export default Empleados;
