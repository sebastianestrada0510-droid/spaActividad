import { useEffect, useState } from "react";
import api from "../../api/axios";

function Ventas() {
    const [busqueda, setBusqueda] = useState("");
    const [ventas, setVentas] = useState([]);
    const [ventaSeleccionada, setVentaSeleccionada] =
        useState(null);

    const cargarVentas = async () => {
        try {
            const { data } =
                await api.get("/ventas");

            setVentas(data);

        } catch (error) {

            console.error(error);

        }
    };

    useEffect(() => {
        cargarVentas();
    }, []);

    const ventasFiltradas = ventas.filter((venta) => {

        const cliente =
            venta.cliente?.nombre?.toLowerCase() || "";

        const empleado =
            venta.empleado?.nombre?.toLowerCase() || "";

        return (
            cliente.includes(busqueda.toLowerCase()) ||
            empleado.includes(busqueda.toLowerCase()) ||
            venta.id.toString().includes(busqueda)
        );
    });

    return (
        <div>

            <h1 className="mb-4">
                Historial de Ventas
            </h1>
            <div className="card mb-3">

                <div className="card-body">

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Buscar por cliente, empleado o ID..."
                        value={busqueda}
                        onChange={(e) =>
                            setBusqueda(e.target.value)
                        }
                    />

                </div>

            </div>

            <div className="card">

                <div className="card-body">

                    <table className="table table-striped align-middle">

                        <thead>

                            <tr>
                                <th>ID</th>
                                <th>Cliente</th>
                                <th>Empleado</th>
                                <th>Total</th>
                                <th>Método Pago</th>
                                <th>Fecha</th>
                                <th>Acciones</th>
                            </tr>

                        </thead>

                        <tbody>

                            {ventasFiltradas.map((venta) => (

                                <tr key={venta.id}>

                                    <td>
                                        {venta.id}
                                    </td>

                                    <td>
                                        {venta.cliente?.nombre ||
                                            "VENTA RÁPIDA"}
                                    </td>

                                    <td>
                                        {venta.empleado?.nombre}
                                    </td>

                                    <td>
                                        $
                                        {Number(
                                            venta.total
                                        ).toLocaleString()}
                                    </td>

                                    <td>
                                        {venta.metodoPago}
                                    </td>

                                    <td>
                                        {new Date(
                                            venta.fecha
                                        ).toLocaleString()}
                                    </td>

                                    <td>

                                        <button
                                            className="btn btn-primary btn-sm"
                                            onClick={() =>
                                                setVentaSeleccionada(
                                                    venta
                                                )
                                            }
                                        >
                                            Ver Detalle
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

            {ventaSeleccionada && (

                <div
                    className="modal d-block"
                    style={{
                        backgroundColor:
                            "rgba(0,0,0,0.5)",
                    }}
                >

                    <div className="modal-dialog modal-lg">

                        <div className="modal-content">

                            <div className="modal-header">

                                <h5 className="modal-title">

                                    Venta #

                                    {ventaSeleccionada.id}

                                </h5>

                                <button
                                    className="btn-close"
                                    onClick={() =>
                                        setVentaSeleccionada(
                                            null
                                        )
                                    }
                                />

                            </div>

                            <div className="modal-body">

                                <p>

                                    <strong>
                                        Cliente:
                                    </strong>

                                    {" "}

                                    {ventaSeleccionada.cliente?.nombre ||
                                        "VENTA RÁPIDA"}

                                </p>

                                <p>

                                    <strong>
                                        Empleado:
                                    </strong>

                                    {" "}

                                    {ventaSeleccionada.empleado?.nombre}

                                </p>

                                <p>

                                    <strong>
                                        Método:
                                    </strong>

                                    {" "}

                                    {ventaSeleccionada.metodoPago}

                                </p>

                                <hr />

                                <h5>
                                    Productos y Servicios
                                </h5>

                                {ventaSeleccionada.detalles?.map(
                                    (detalle) => (

                                        <div
                                            key={detalle.id}
                                            className="border-bottom mb-3 pb-2"
                                        >

                                            <strong>

                                                {detalle.producto?.nombre ||

                                                    detalle.servicio?.nombre}

                                            </strong>

                                            <br />

                                            Cantidad:

                                            {" "}

                                            {detalle.cantidad}

                                            <br />

                                            Precio:

                                            {" "}

                                            $

                                            {Number(
                                                detalle.precio
                                            ).toLocaleString()}

                                        </div>

                                    )
                                )}

                                <hr />

                                <h4 className="text-success">

                                    Total:

                                    $

                                    {Number(
                                        ventaSeleccionada.total
                                    ).toLocaleString()}

                                </h4>

                            </div>

                            <div className="modal-footer">

                                <button
                                    className="btn btn-secondary"
                                    onClick={() =>
                                        setVentaSeleccionada(
                                            null
                                        )
                                    }
                                >
                                    Cerrar
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Ventas;