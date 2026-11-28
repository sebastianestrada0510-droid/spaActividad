import { useEffect, useState } from "react";
import api from "../../api/axios";

function Caja() {
    const [caja, setCaja] = useState(null);
    const [montoInicial, setMontoInicial] = useState("");

    const cargarCaja = async () => {
        try {
            const { data } = await api.get("/caja/actual");
            setCaja(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        cargarCaja();
    }, []);

    const abrirCaja = async () => {
        try {
            await api.post("/caja/abrir", {
                montoInicial: Number(montoInicial),
            });

            setMontoInicial("");
            cargarCaja();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Error al abrir caja"
            );
        }
    };

    const cerrarCaja = async () => {
        const montoFinal = prompt(
            "Ingrese el monto final de caja"
        );

        if (!montoFinal) return;

        try {
            await api.put("/caja/cerrar", {
                montoFinal: Number(montoFinal),
            });

            cargarCaja();

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="container-fluid p-4">

            <h1 className="mb-4">
                💰 Caja Diaria
            </h1>

            <div className="card shadow border-0 rounded-4">

                <div className="card-body">

                    {caja ? (
                        <>
                            <div className="mb-4">

                                <h4 className="text-success">
                                    🟢 Caja Abierta
                                </h4>

                                <hr />

                                <p>
                                    <strong>
                                        ID:
                                    </strong>{" "}
                                    {caja.id}
                                </p>

                                <p>
                                    <strong>
                                        Fecha:
                                    </strong>{" "}
                                    {new Date(
                                        caja.fecha
                                    ).toLocaleString()}
                                </p>

                                <p>
                                    <strong>
                                        Monto Inicial:
                                    </strong>{" "}
                                    $
                                    {Number(
                                        caja.montoInicial
                                    ).toLocaleString()}
                                </p>

                            </div>

                            <button
                                className="btn btn-danger"
                                onClick={cerrarCaja}
                            >
                                Cerrar Caja
                            </button>
                        </>
                    ) : (
                        <>
                            <h4 className="text-danger mb-4">
                                🔴 No hay caja abierta
                            </h4>

                            <div className="mb-3">

                                <label className="form-label">
                                    Monto Inicial
                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    value={montoInicial}
                                    onChange={(e) =>
                                        setMontoInicial(
                                            e.target.value
                                        )
                                    }
                                />

                            </div>

                            <button
                                className="btn btn-success"
                                onClick={abrirCaja}
                            >
                                Abrir Caja
                            </button>
                        </>
                    )}

                </div>

            </div>

        </div>
    );
}

export default Caja;