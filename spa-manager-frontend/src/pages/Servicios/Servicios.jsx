import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import api from "../../api/axios";

function Servicios() {
    const [servicios, setServicios] = useState([]);
    const [categorias, setCategorias] = useState([]);

    const [form, setForm] = useState({
        nombre: "",
        descripcion: "",
        precio: "",
        duracion: "",
        categoriaId: "",
    });

    const [editando, setEditando] = useState(null);

    useEffect(() => {
        cargarServicios();
        cargarCategorias();
    }, []);

    const cargarServicios = async () => {
        try {
            const response = await api.get("/servicios");
            setServicios(response.data);
        } catch (error) {
            console.error(error);
        }
    };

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
            descripcion: "",
            precio: "",
            duracion: "",
            categoriaId: "",
        });

        setEditando(null);
    };

    const guardarServicio = async (e) => {
        e.preventDefault();

        try {
            const data = {
                ...form,
                precio: Number(form.precio),
                duracion: Number(form.duracion),
                categoriaId: Number(form.categoriaId),
            };

            if (editando) {
                await api.put(
                    `/servicios/${editando}`,
                    data
                );

                Swal.fire(
                    "Actualizado",
                    "Servicio actualizado correctamente",
                    "success"
                );
            } else {
                await api.post(
                    "/servicios",
                    data
                );

                Swal.fire(
                    "Creado",
                    "Servicio creado correctamente",
                    "success"
                );
            }

            limpiarFormulario();
            cargarServicios();

        } catch (error) {
            Swal.fire(
                "Error",
                error.response?.data?.message ||
                "Error al guardar",
                "error"
            );
        }
    };

    const editarServicio = (servicio) => {
        setEditando(servicio.id);

        setForm({
            nombre: servicio.nombre || "",
            descripcion: servicio.descripcion || "",
            precio: servicio.precio || "",
            duracion: servicio.duracion || "",
            categoriaId:
                servicio.categoriaId || "",
        });
    };

    const eliminarServicio = async (id) => {
        const result = await Swal.fire({
            title: "¿Eliminar servicio?",
            text: "Esta acción no se puede deshacer",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Eliminar",
        });

        if (!result.isConfirmed) return;

        try {
            await api.delete(`/servicios/${id}`);

            Swal.fire(
                "Eliminado",
                "Servicio eliminado correctamente",
                "success"
            );

            cargarServicios();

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
                Gestión de Servicios
            </h1>

            <div className="card mb-4">
                <div className="card-body">

                    <form onSubmit={guardarServicio}>

                        <div className="row">

                            <div className="col-md-4 mb-3">
                                <input
                                    type="text"
                                    className="form-control"
                                    name="nombre"
                                    placeholder="Nombre"
                                    value={form.nombre}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-4 mb-3">
                                <input
                                    type="text"
                                    className="form-control"
                                    name="descripcion"
                                    placeholder="Descripción"
                                    value={form.descripcion}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-2 mb-3">
                                <input
                                    type="number"
                                    className="form-control"
                                    name="precio"
                                    placeholder="Precio"
                                    value={form.precio}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-2 mb-3">
                                <input
                                    type="number"
                                    className="form-control"
                                    name="duracion"
                                    placeholder="Minutos"
                                    value={form.duracion}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        <div className="row">

                            <div className="col-md-4 mb-3">
                                <select
                                    className="form-select"
                                    name="categoriaId"
                                    value={form.categoriaId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">
                                        Seleccione categoría
                                    </option>

                                    {categorias.map(
                                        (categoria) => (
                                            <option
                                                key={categoria.id}
                                                value={categoria.id}
                                            >
                                                {categoria.nombre}
                                            </option>
                                        )
                                    )}
                                </select>
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary me-2"
                        >
                            {editando
                                ? "Actualizar"
                                : "Crear Servicio"}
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
                                <th>Categoría</th>
                                <th>Precio</th>
                                <th>Duración</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {servicios.map((servicio) => (
                                <tr key={servicio.id}>
                                    <td>{servicio.id}</td>

                                    <td>{servicio.nombre}</td>

                                    <td>
                                        {servicio.categoria?.nombre}
                                    </td>

                                    <td>
                                        $
                                        {Number(
                                            servicio.precio
                                        ).toLocaleString()}
                                    </td>

                                    <td>
                                        {servicio.duracion} min
                                    </td>

                                    <td>
                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() =>
                                                editarServicio(
                                                    servicio
                                                )
                                            }
                                        >
                                            Editar
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                eliminarServicio(
                                                    servicio.id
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

export default Servicios;