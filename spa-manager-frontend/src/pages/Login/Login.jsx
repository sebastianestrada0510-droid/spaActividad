import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import api from "../../api/axios";

function Login() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const { data } = await api.post(
                "/auth/login",
                form
            );

            localStorage.setItem(
                "token",
                data.token
            );

            Swal.fire({
                icon: "success",
                title: "Bienvenido",
            });

            navigate("/dashboard");

        } catch (error) {

            Swal.fire({
                icon: "error",
                title: "Error",
                text:
                    error.response?.data?.message ||
                    "Credenciales incorrectas",
            });

        }
    };

    return (
        <div>
            <h1>Login Spa Manager</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    name="email"
                    placeholder="Correo"
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Contraseña"
                    onChange={handleChange}
                />

                <button type="submit">
                    Ingresar
                </button>
            </form>
        </div>
    );
}

export default Login;