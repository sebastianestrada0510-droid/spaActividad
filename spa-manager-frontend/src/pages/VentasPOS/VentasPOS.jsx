import { useEffect, useState } from "react";
import api from "../../api/axios";
import Swal from "sweetalert2";

function VentasPOS() {
    const [productos, setProductos] = useState([]);
    const [servicios, setServicios] = useState([]);
    const [clientes, setClientes] = useState([]);
    const [empleados, setEmpleados] = useState([]);
    const [carrito, setCarrito] = useState([]);
    const [mostrarCarrito, setMostrarCarrito] = useState(false);
    const [empleadoId, setEmpleadoId] = useState("");
    const [ventaRapida, setVentaRapida] = useState(false);
    const [clienteBusqueda, setClienteBusqueda] = useState("");
    const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
    const [metodoPago, setMetodoPago] = useState("EFECTIVO");

    useEffect(() => {
        Promise.all([
            api.get("/productos"),
            api.get("/servicios"),
            api.get("/clientes"),
            api.get("/empleados"),
        ])
            .then(([productosResponse, serviciosResponse, clientesResponse, empleadosResponse]) => {
                setProductos(productosResponse.data || []);
                setServicios(serviciosResponse.data || []);
                setClientes(clientesResponse.data || []);
                setEmpleados(empleadosResponse.data || []);
            })
            .catch((error) => {
                console.error(error);
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "No se pudieron cargar los datos del POS",
                });
            });
    }, []);

    const agregarProducto = (producto) => {
        setCarrito((prev) => {
            const existente = prev.find((item) => item.productoId === producto.id);

            if (existente) {
                if (existente.cantidad >= Number(producto.stock || 0)) {
                    Swal.fire({
                        icon: "warning",
                        title: "Stock agotado",
                        text: `Solo hay ${producto.stock} unidades disponibles`,
                    });
                    return prev;
                }

                return prev.map((item) =>
                    item.productoId === producto.id
                        ? { ...item, cantidad: item.cantidad + 1 }
                        : item
                );
            }

            return [
                ...prev,
                {
                    tipo: "PRODUCTO",
                    productoId: producto.id,
                    nombre: producto.nombre,
                    descripcion: producto.descripcion,
                    imagen: producto.imagen,
                    precio: Number(producto.precio),
                    cantidad: 1,
                    stock: producto.stock,
                }
            ];
        });
    };

    const agregarServicio = (servicio) => {
        setCarrito((prev) => {
            const existente = prev.find((item) => item.servicioId === servicio.id);

            if (existente) {
                return prev.map((item) =>
                    item.servicioId === servicio.id
                        ? { ...item, cantidad: item.cantidad + 1 }
                        : item
                );
            }

            return [
                ...prev,
                {
                    tipo: "SERVICIO",
                    servicioId: servicio.id,
                    nombre: servicio.nombre,
                    precio: Number(servicio.precio),
                    cantidad: 1,
                },
            ];
        });
    };

    const eliminarItem = (index) => {
        setCarrito((prev) => prev.filter((_, i) => i !== index));
    };

    const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

    const clientesFiltrados = clientes.filter((cliente) =>
        cliente.nombre?.toLowerCase().includes(clienteBusqueda.toLowerCase())
    );

    const aumentarCantidad = (index) => {
        setCarrito((prev) =>
            prev.map((item, i) => {
                if (i !== index) return item;

                if (item.tipo === "PRODUCTO" && item.cantidad >= item.stock) {
                    Swal.fire({
                        icon: "warning",
                        title: "Stock agotado",
                        text: `Solo tienes ${item.stock} unidades disponibles`,
                    });
                    return item;
                }

                return { ...item, cantidad: item.cantidad + 1 };
            })
        );
    };

    const disminuirCantidad = (index) => {
        setCarrito((prev) =>
            prev
                .map((item, i) => (i === index ? { ...item, cantidad: item.cantidad - 1 } : item))
                .filter((item) => item.cantidad > 0)
        );
    };

    const guardarVenta = async () => {
        try {
            if (!empleadoId) {
                Swal.fire("Error", "Seleccione un empleado", "error");
                return;
            }

            if (carrito.length === 0) {
                Swal.fire("Error", "Agregue productos o servicios", "error");
                return;
            }

            let clienteIdVenta = null;

            if (!ventaRapida) {
                if (clienteSeleccionado) {
                    clienteIdVenta = clienteSeleccionado.id;
                } else if (clienteBusqueda.trim()) {
                    const clienteResponse = await api.post("/clientes", {
                        nombre: clienteBusqueda.trim(),
                    });
                    clienteIdVenta = clienteResponse.data.id;
                }
            }

            const data = {
                clienteId: clienteIdVenta,
                empleadoId: Number(empleadoId),
                metodoPago,
                items: carrito.map((item) => ({
                    productoId: item.productoId || null,
                    servicioId: item.servicioId || null,
                    cantidad: item.cantidad,
                    precio: item.precio,
                })),
            };

            await api.post("/ventas", data);

            Swal.fire("Éxito", "Venta registrada correctamente", "success");

            setCarrito([]);
            setClienteBusqueda("");
            setClienteSeleccionado(null);
            setVentaRapida(false);
            setEmpleadoId("");
            setMetodoPago("EFECTIVO");
            setMostrarCarrito(false);
        } catch (error) {
            Swal.fire(
                "Error",
                error.response?.data?.message || "No se pudo guardar la venta",
                "error"
            );
        }
    };

    return (
        <div className="container-fluid py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="mb-0">Punto de Venta</h1>
                <button
                    type="button"
                    className="btn btn-success"
                    onClick={() => setMostrarCarrito(true)}
                >
                    🛒 Carrito ({carrito.length})
                </button>
            </div>

            <div className="row g-4">
                <div className="col-12">
                    <div className="card shadow-sm mb-4">
                        <div className="card-header bg-primary text-white">
                            <h4 className="mb-0">Productos</h4>
                        </div>
                        <div className="card-body">
                            {productos.length === 0 ? (
                                <p className="mb-0 text-muted">No hay productos disponibles.</p>
                            ) : (
                                <div className="row g-3">
                                    {productos.map((producto) => (
                                        <div key={producto.id} className="col-md-3">
                                            <div className="card h-100 shadow-sm">
                                                <img
                                                    src={producto.imagen || "https://placehold.co/300x200?text=Producto"}
                                                    alt={producto.nombre}
                                                    className="card-img-top"
                                                    style={{ height: "180px", objectFit: "cover" }}
                                                />
                                                <div className="card-body d-flex flex-column">
                                                    <h5 className="card-title">{producto.nombre}</h5>
                                                    <p className="text-muted small mb-2">
                                                        {producto.descripcion || "Producto disponible"}
                                                    </p>
                                                    <div className="d-flex justify-content-between align-items-center mt-auto mb-3">
                                                        <span className="fw-bold text-success">
                                                            ${Number(producto.precio).toLocaleString()}
                                                        </span>
                                                        <span className="badge bg-light text-dark">
                                                            Stock: {producto.stock ?? 0}
                                                        </span>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        className="btn btn-primary w-100"
                                                        onClick={() => agregarProducto(producto)}
                                                    >
                                                        Agregar
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="card shadow-sm">
                        <div className="card-header bg-success text-white">
                            <h4 className="mb-0">Servicios</h4>
                        </div>
                        <div className="card-body">
                            {servicios.length === 0 ? (
                                <p className="mb-0 text-muted">No hay servicios disponibles.</p>
                            ) : (
                                <div className="row g-3">
                                    {servicios.map((servicio) => (
                                        <div key={servicio.id} className="col-md-3">
                                            <div className="card h-100 shadow-sm">
                                                <img
                                                    src="https://placehold.co/300x200?text=Servicio"
                                                    alt={servicio.nombre}
                                                    className="card-img-top"
                                                    style={{ height: "180px", objectFit: "cover" }}
                                                />
                                                <div className="card-body d-flex flex-column">
                                                    <h5 className="card-title">{servicio.nombre}</h5>
                                                    <p className="text-muted small mb-2">
                                                        {servicio.descripcion || "Servicio disponible"}
                                                    </p>
                                                    <div className="d-flex justify-content-between align-items-center mt-auto mb-3">
                                                        <span className="fw-bold text-success">
                                                            ${Number(servicio.precio).toLocaleString()}
                                                        </span>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        className="btn btn-success w-100"
                                                        onClick={() => agregarServicio(servicio)}
                                                    >
                                                        Agregar
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {mostrarCarrito && (
                <div
                    className="modal d-block"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog modal-lg modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">🛒 Carrito de Compras</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setMostrarCarrito(false)}
                                    aria-label="Cerrar"
                                />
                            </div>

                            <div className="modal-body">
                                <div className="form-check mb-3">
                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        id="ventaRapida"
                                        checked={ventaRapida}
                                        onChange={(e) => setVentaRapida(e.target.checked)}
                                    />
                                    <label className="form-check-label" htmlFor="ventaRapida">
                                        Venta rápida
                                    </label>
                                </div>

                                {!ventaRapida && (
                                    <div className="mb-4">
                                        <label className="form-label">Cliente</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Buscar o escribir cliente..."
                                            value={clienteBusqueda}
                                            onChange={(e) => {
                                                setClienteBusqueda(e.target.value);
                                                setClienteSeleccionado(null);
                                            }}
                                        />

                                        {clienteBusqueda && !clienteSeleccionado && (
                                            <div className="list-group mt-2">
                                                {clientesFiltrados.slice(0, 5).map((cliente) => (
                                                    <button
                                                        key={cliente.id}
                                                        type="button"
                                                        className="list-group-item list-group-item-action"
                                                        onClick={() => {
                                                            setClienteSeleccionado(cliente);
                                                            setClienteBusqueda(cliente.nombre);
                                                        }}
                                                    >
                                                        {cliente.nombre}
                                                    </button>
                                                ))}
                                            </div>
                                        )}

                                        {clienteSeleccionado && (
                                            <div className="alert alert-success mt-2 mb-0">
                                                Cliente seleccionado: <strong>{clienteSeleccionado.nombre}</strong>
                                            </div>
                                        )}
                                    </div>
                                )}

                                <div className="row mb-4">
                                    <div className="col-md-6">
                                        <label className="form-label">Empleado</label>
                                        <select
                                            className="form-select"
                                            value={empleadoId}
                                            onChange={(e) => setEmpleadoId(e.target.value)}
                                        >
                                            <option value="">Seleccione Empleado</option>
                                            {empleados.map((empleado) => (
                                                <option key={empleado.id} value={empleado.id}>
                                                    {empleado.nombre}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Método de Pago</label>
                                        <select
                                            className="form-select"
                                            value={metodoPago}
                                            onChange={(e) => setMetodoPago(e.target.value)}
                                        >
                                            <option value="EFECTIVO">EFECTIVO</option>
                                            <option value="TARJETA">TARJETA</option>
                                            <option value="TRANSFERENCIA">TRANSFERENCIA</option>
                                            <option value="QR">QR</option>
                                        </select>
                                    </div>
                                </div>

                                {carrito.length === 0 && (
                                    <p className="mb-0 text-muted">No hay productos ni servicios agregados.</p>
                                )}

                                {carrito.map((item, index) => (
                                    <div
                                        key={`${item.tipo}-${item.productoId || item.servicioId || index}`}
                                        className="border-bottom pb-3 mb-3"
                                    >
                                        <div className="d-flex justify-content-between align-items-start">
                                            <div className="d-flex align-items-center gap-3">
                                                {item.imagen ? (
                                                    <img
                                                        src={item.imagen}
                                                        alt={item.nombre}
                                                        className="border rounded bg-light"
                                                        style={{
                                                            width: "90px",
                                                            height: "90px",
                                                            objectFit: "cover",
                                                        }}
                                                    />
                                                ) : (
                                                    <div
                                                        className="d-flex align-items-center justify-content-center bg-light border rounded"
                                                        style={{
                                                            width: "90px",
                                                            height: "90px",
                                                            fontSize: "12px",
                                                            color: "#777",
                                                        }}
                                                    >
                                                        Sin imagen
                                                    </div>
                                                )}

                                                <div>
                                                    <h6 className="mb-1 fw-bold">{item.nombre}</h6>
                                                    {item.descripcion && (
                                                        <p className="text-muted small mb-1">{item.descripcion}</p>
                                                    )}
                                                    {item.tipo === "PRODUCTO" && (
                                                        <small className="text-secondary">
                                                            Stock disponible: {item.stock}
                                                        </small>
                                                    )}
                                                </div>
                                            </div>

                                            <button
                                                type="button"
                                                className="btn btn-danger btn-sm"
                                                onClick={() => eliminarItem(index)}
                                            >
                                                X
                                            </button>
                                        </div>

                                        <div className="d-flex justify-content-between align-items-center mt-3">
                                            <div className="d-flex align-items-center gap-2">
                                                <button
                                                    type="button"
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => disminuirCantidad(index)}
                                                >
                                                    -
                                                </button>

                                                <span className="fw-bold">{item.cantidad}</span>

                                                <button
                                                    type="button"
                                                    className="btn btn-success btn-sm"
                                                    onClick={() => aumentarCantidad(index)}
                                                >
                                                    +
                                                </button>
                                            </div>

                                            <div className="fw-bold text-success fs-5">
                                                ${(item.precio * item.cantidad).toLocaleString()}
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                <hr />
                                <h3 className="text-primary mb-0">Total: ${total.toLocaleString()}</h3>
                            </div>

                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setMostrarCarrito(false)}
                                >
                                    Cerrar
                                </button>
                                <button type="button" className="btn btn-success" onClick={guardarVenta}>
                                    Guardar Venta
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )
            }
        </div >
    );
}

export default VentasPOS;
