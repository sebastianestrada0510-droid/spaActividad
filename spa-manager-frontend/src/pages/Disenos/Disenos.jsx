import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import api from "../../api/axios";

function Disenos() {
    const [disenos, setDisenos] = useState([]);

    const [form, setForm] = useState({
        nombre: "",
        categoria: "",
        precio: "",
        tiempo: "",
        imagen: "",
        activo: true,
    });

    const [editando, setEditando] = useState(null);

    const cargarDisenos = async () => {
        try {
            const { data } = await api.get("/disenos");
            setDisenos(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        api.get("/disenos")
            .then((response) => setDisenos(response.data))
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
            categoria: "",
            precio: "",
            tiempo: "",
            imagen: "",
            activo: true,
        });

        setEditando(null);
    };

    const guardarDiseno = async (e) => {
        e.preventDefault();

        try {
            const data = {
                ...form,
                precio: Number(form.precio),
                tiempo: Number(form.tiempo),
            };

            if (editando) {
                await api.put(`/disenos/${editando}`, data);

                Swal.fire(
                    "Actualizado",
                    "Diseño actualizado correctamente",
                    "success"
                );
            } else {
                await api.post("/disenos", data);

                Swal.fire(
                    "Creado",
                    "Diseño creado correctamente",
                    "success"
                );
            }

            limpiarFormulario();
            cargarDisenos();
        } catch (error) {
            Swal.fire(
                "Error",
                error.response?.data?.message ||
                "Error al guardar",
                "error"
            );
        }
    };

    const editarDiseno = (diseno) => {
        setEditando(diseno.id);

        setForm({
            nombre: diseno.nombre || "",
            categoria: diseno.categoria || "",
            precio: diseno.precio || "",
            tiempo: diseno.tiempo ?? "",
            imagen: diseno.imagen || "",
            activo: diseno.activo ?? true,
        });
    };

    const eliminarDiseno = async (id) => {
        const result = await Swal.fire({
            title: "¿Eliminar diseño?",
            text: "Esta acción no se puede deshacer",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Eliminar",
        });

        if (!result.isConfirmed) return;

        try {
            await api.delete(`/disenos/${id}`);

            Swal.fire(
                "Eliminado",
                "Diseño eliminado correctamente",
                "success"
            );

            cargarDisenos();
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
            <h1 className="mb-4">Gestión de Diseños</h1>

            <div className="card mb-4">
                <div className="card-body">
                    <form onSubmit={guardarDiseno}>
                        <div className="row">
                            <div className="col-md-3 mb-3">
                                <input type="text" className="form-control" name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} required />
                            </div>
                            <div className="col-md-2 mb-3">
                                <input type="text" className="form-control" name="categoria" placeholder="Categoría" value={form.categoria} onChange={handleChange} required />
                            </div>
                            <div className="col-md-2 mb-3">
                                <input type="number" className="form-control" name="precio" placeholder="Precio" value={form.precio} onChange={handleChange} min="0" step="0.01" required />
                            </div>
                            <div className="col-md-2 mb-3">
                                <input type="number" className="form-control" name="tiempo" placeholder="Tiempo (min)" value={form.tiempo} onChange={handleChange} min="1" step="1" required />
                            </div>
                            <div className="col-md-3 mb-3">
                                <input type="url" className="form-control" name="imagen" placeholder="URL de imagen" value={form.imagen} onChange={handleChange} />
                            </div>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="disenoActivo" name="activo" checked={form.activo} onChange={(e) => setForm({ ...form, activo: e.target.checked })} />
                            <label className="form-check-label" htmlFor="disenoActivo">Diseño activo</label>
                        </div>

                        <button type="submit" className="btn btn-primary me-2">
                            {editando ? "Actualizar" : "Crear diseño"}
                        </button>
                        <button type="button" className="btn btn-secondary" onClick={limpiarFormulario}>Limpiar</button>
                    </form>
                </div>
            </div>

            <div className="card">
                <div className="card-body">
                    <table className="table table-striped align-middle">
                        <thead>
                            <tr>
                                <th>Imagen</th>
                                <th>Nombre</th>
                                <th>Categoría</th>
                                <th>Precio</th>
                                <th>Tiempo</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {disenos.map((diseno) => (
                                <tr key={diseno.id}>
                                    <td>
                                        {diseno.imagen ? <img src={diseno.imagen} alt={diseno.nombre} width="48" height="48" className="rounded object-fit-cover" /> : "Sin imagen"}
                                    </td>
                                    <td>{diseno.nombre}</td>
                                    <td>{diseno.categoria}</td>
                                    <td>${Number(diseno.precio).toFixed(2)}</td>
                                    <td>{diseno.tiempo} min</td>
                                    <td>
                                        <span className={`badge ${diseno.activo ? "bg-success" : "bg-secondary"}`}>
                                            {diseno.activo ? "Activo" : "Inactivo"}
                                        </span>
                                    </td>
                                    <td>
                                        <button type="button" className="btn btn-warning btn-sm me-2" onClick={() => editarDiseno(diseno)}>Editar</button>
                                        <button type="button" className="btn btn-danger btn-sm" onClick={() => eliminarDiseno(diseno.id)}>Eliminar</button>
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

export default Disenos;

