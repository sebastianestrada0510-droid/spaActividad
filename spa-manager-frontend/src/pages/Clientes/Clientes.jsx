import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import api from "../../api/axios";

function Clientes() {
    const [clientes, setClientes] = useState([]);

    const [form, setForm] = useState({
        nombre: "",
        telefono: "",
        email: "",
        observaciones: "",
    });

    const [editando, setEditando] = useState(null);
    useEffect(() => {
        console.log("EDITANDO =", editando);
    }, [editando]);

    console.log("EDITANDO =", editando);

    useEffect(() => {
        cargarClientes();
    }, []);

    const cargarClientes = async () => {
        try {
            const response = await api.get("/clientes");
            setClientes(response.data);
        } catch (error) {
            console.error(error);
        }
    };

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
            observaciones: "",
        });

        setEditando(null);
    };

    const guardarCliente = async (e) => {
        e.preventDefault();

        try {
            if (editando) {
                await api.put(
                    `/clientes/${editando}`,
                    form
                );

                Swal.fire(
                    "Actualizado",
                    "Cliente actualizado correctamente",
                    "success"
                );
            } else {
                await api.post(
                    "/clientes",
                    form
                );

                Swal.fire(
                    "Creado",
                    "Cliente creado correctamente",
                    "success"
                );
            }

            limpiarFormulario();
            cargarClientes();

        } catch (error) {
            Swal.fire(
                "Error",
                error.response?.data?.message ||
                "Error al guardar",
                "error"
            );
        }
    };
    const editarCliente = (cliente) => {
        setEditando(cliente.id);

        setForm({
            nombre: cliente.nombre || "",
            telefono: cliente.telefono || "",
            email: cliente.email || "",
            observaciones:
                cliente.observaciones || "",
        });
    };

    const eliminarCliente = async (id) => {
        const result = await Swal.fire({
            title: "¿Eliminar cliente?",
            text: "Esta acción no se puede deshacer",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Eliminar",
        });

        if (!result.isConfirmed) return;

        try {
            await api.delete(`/clientes/${id}`);

            Swal.fire(
                "Eliminado",
                "Cliente eliminado correctamente",
                "success"
            );

            cargarClientes();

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
                Gestión de Clientes
            </h1>

            <div className="card mb-4">
                <div className="card-body">

                    <form onSubmit={guardarCliente}>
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
                                    type="text"
                                    className="form-control"
                                    placeholder="Observaciones"
                                    name="observaciones"
                                    value={form.observaciones}
                                    onChange={handleChange}
                                />
                            </div>

                        </div>

                        <button
                            className="btn btn-primary me-2"
                            type="submit"
                        >
                            {editando
                                ? "Actualizar"
                                : "Crear Cliente"}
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
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {clientes.map((cliente) => (
                                <tr key={cliente.id}>
                                    <td>{cliente.id}</td>
                                    <td>{cliente.nombre}</td>
                                    <td>{cliente.telefono}</td>
                                    <td>{cliente.email}</td>

                                    <td>
                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() =>
                                                editarCliente(cliente)
                                            }
                                        >
                                            Editar
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                eliminarCliente(
                                                    cliente.id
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

export default Clientes;