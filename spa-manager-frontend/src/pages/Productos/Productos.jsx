import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import api from "../../api/axios";

function Productos() {
    const [productos, setProductos] = useState([]);

    const [form, setForm] = useState({
        nombre: "",
        descripcion: "",
        precio: "",
        stock: "",
        imagen: "",
        activo: true,
    });

    const [editando, setEditando] = useState(null);

    const cargarProductos = async () => {
        try {
            const response = await api.get("/productos");
            setProductos(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        api.get("/productos")
            .then((response) => setProductos(response.data))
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
            descripcion: "",
            precio: "",
            stock: "",
            imagen: "",
            activo: true,
        });

        setEditando(null);
    };

    const guardarProducto = async (e) => {
        e.preventDefault();

        try {
            const data = {
                ...form,
                precio: Number(form.precio),
                stock: Number(form.stock),
            };

            if (editando) {
                await api.put(`/productos/${editando}`, data);

                Swal.fire(
                    "Actualizado",
                    "Producto actualizado correctamente",
                    "success"
                );
            } else {
                await api.post("/productos", data);

                Swal.fire(
                    "Creado",
                    "Producto creado correctamente",
                    "success"
                );
            }

            limpiarFormulario();
            cargarProductos();
        } catch (error) {
            Swal.fire(
                "Error",
                error.response?.data?.message ||
                "Error al guardar",
                "error"
            );
        }
    };

    const editarProducto = (producto) => {
        setEditando(producto.id);

        setForm({
            nombre: producto.nombre || "",
            descripcion: producto.descripcion || "",
            precio: producto.precio || "",
            stock: producto.stock ?? "",
            imagen: producto.imagen || "",
            activo: producto.activo ?? true,
        });
    };

    const eliminarProducto = async (id) => {
        const result = await Swal.fire({
            title: "¿Eliminar producto?",
            text: "Esta acción no se puede deshacer",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Eliminar",
        });

        if (!result.isConfirmed) return;

        try {
            await api.delete(`/productos/${id}`);

            Swal.fire(
                "Eliminado",
                "Producto eliminado correctamente",
                "success"
            );

            cargarProductos();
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
            <h1 className="mb-4">Gestión de Productos</h1>

            <div className="card mb-4">

                <div className="card-body">
                    <form onSubmit={guardarProducto}>
                        <div className="row">
                            <div className="col-md-3 mb-3">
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

                            <div className="col-md-3 mb-3">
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
                                    min="0"
                                    step="0.01"
                                    required
                                />
                            </div>

                            <div className="col-md-2 mb-3">
                                <input
                                    type="number"
                                    className="form-control"
                                    name="stock"
                                    placeholder="Stock"
                                    value={form.stock}
                                    onChange={handleChange}
                                    min="0"
                                    step="1"
                                    required
                                />
                            </div>

                            <div className="col-md-2 mb-3">
                                <input
                                    type="url"
                                    className="form-control"
                                    name="imagen"
                                    placeholder="URL de imagen"
                                    value={form.imagen}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="form-check mb-3">
                            <input
                                type="checkbox"
                                className="form-check-input"
                                id="productoActivo"
                                name="activo"
                                checked={form.activo}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        activo: e.target.checked,
                                    })
                                }
                            />
                            <label className="form-check-label" htmlFor="productoActivo">
                                Producto activo
                            </label>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary me-2"
                        >
                            {editando ? "Actualizar" : "Crear producto"}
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
                    <table className="table table-striped align-middle">
                        <thead>
                            <tr>
                                <th>Imagen</th>
                                <th>Nombre</th>
                                <th>Descripción</th>
                                <th>Precio</th>
                                <th>Stock</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {productos.map((producto) => (
                                <tr key={producto.id}>
                                    <td>
                                        {producto.imagen ? (
                                            <img
                                                src={producto.imagen}
                                                alt={producto.nombre}
                                                width="48"
                                                height="48"
                                                className="rounded object-fit-cover"
                                            />
                                        ) : (
                                            "Sin imagen"
                                        )}
                                    </td>
                                    <td>{producto.nombre}</td>
                                    <td>{producto.descripcion || "-"}</td>
                                    <td>${Number(producto.precio).toFixed(2)}</td>
                                    <td>{producto.stock}</td>
                                    <td>
                                        <span className={`badge ${producto.activo ? "bg-success" : "bg-secondary"}`}>
                                            {producto.activo ? "Activo" : "Inactivo"}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            type="button"
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() => editarProducto(producto)}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-danger btn-sm"
                                            onClick={() => eliminarProducto(producto.id)}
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

export default Productos;