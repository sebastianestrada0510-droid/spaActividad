import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import api from "../../api/axios";

function Categorias() {
    const [categorias, setCategorias] = useState([]);

    const [form, setForm] = useState({
        nombre: "",
    });

    const [editando, setEditando] = useState(null);

    useEffect(() => {
        cargarCategorias();
    }, []);

    const cargarCategorias = async () => {
        try {
            const response = await api.get("/categorias");

            setCategorias(response.data);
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
        });

        setEditando(null);
    };

    const guardarCategoria = async (e) => {
        e.preventDefault();

        try {
            if (editando) {
                await api.put(
                    `/categorias/${editando}`,
                    form
                );

                Swal.fire(
                    "Actualizada",
                    "Categoría actualizada correctamente",
                    "success"
                );
            } else {
                await api.post(
                    "/categorias",
                    form
                );

                Swal.fire(
                    "Creada",
                    "Categoría creada correctamente",
                    "success"
                );
            }

            limpiarFormulario();
            cargarCategorias();

        } catch (error) {
            Swal.fire(
                "Error",
                error.response?.data?.message ||
                "Error al guardar",
                "error"
            );
        }
    };

    const editarCategoria = (categoria) => {
        setEditando(categoria.id);

        setForm({
            nombre: categoria.nombre || "",
        });
    };

    const eliminarCategoria = async (id) => {
        const result = await Swal.fire({
            title: "¿Eliminar categoría?",
            text: "Esta acción no se puede deshacer",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Eliminar",
        });

        if (!result.isConfirmed) return;

        try {
            await api.delete(`/categorias/${id}`);

            Swal.fire(
                "Eliminada",
                "Categoría eliminada correctamente",
                "success"
            );

            cargarCategorias();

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
                Gestión de Categorías
            </h1>

            <div className="card mb-4">
                <div className="card-body">
                    <form onSubmit={guardarCategoria}>

                        <div className="row">

                            <div className="col-md-6 mb-3">
                                <input
                                    type="text"
                                    className="form-control"
                                    name="nombre"
                                    placeholder="Nombre categoría"
                                    value={form.nombre}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary me-2"
                        >
                            {editando
                                ? "Actualizar"
                                : "Crear Categoría"}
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
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {categorias.map((categoria) => (
                                <tr key={categoria.id}>
                                    <td>{categoria.id}</td>
                                    <td>{categoria.nombre}</td>

                                    <td>
                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() =>
                                                editarCategoria(categoria)
                                            }
                                        >
                                            Editar
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                eliminarCategoria(
                                                    categoria.id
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

export default Categorias;