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

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { data } = await api.post("/auth/login", form);

            localStorage.setItem("token", data.token);

            await Swal.fire({
                icon: "success",
                title: "¡Bienvenido!",
                text: "Inicio de sesión exitoso",
                confirmButtonColor: "#b76e79",
            });

            navigate("/dashboard");

        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "No pudimos iniciar sesión",
                text:
                    error.response?.data?.message ||
                    "Verifica tu correo y contraseña",
                confirmButtonColor: "#b76e79",
            });
        } finally {
            setLoading(false);
        }
    };

    const styles = {
        page: {
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            boxSizing: "border-box",
            background:
                "linear-gradient(135deg, #fff8f8 0%, #f7e6e8 50%, #ead3d7 100%)",
            fontFamily: "'Segoe UI', Arial, sans-serif",
        },

        card: {
            width: "100%",
            maxWidth: "420px",
            backgroundColor: "#ffffff",
            borderRadius: "24px",
            padding: "40px",
            boxSizing: "border-box",
            boxShadow: "0 20px 60px rgba(90, 50, 60, 0.15)",
            border: "1px solid rgba(183, 110, 121, 0.15)",
        },

        logoContainer: {
            textAlign: "center",
            marginBottom: "25px",
        },

        logo: {
            width: "70px",
            height: "70px",
            margin: "0 auto 15px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            background:
                "linear-gradient(135deg, #b76e79 0%, #d8a0a8 100%)",
            color: "#ffffff",
            fontSize: "30px",
            fontWeight: "bold",
            boxShadow: "0 8px 25px rgba(183, 110, 121, 0.3)",
        },

        title: {
            margin: "0",
            color: "#372a2d",
            fontSize: "30px",
            fontWeight: "700",
        },

        brand: {
            color: "#b76e79",
        },

        subtitle: {
            color: "#8b7c7f",
            fontSize: "14px",
            marginTop: "10px",
            lineHeight: "1.5",
        },

        formGroup: {
            marginBottom: "20px",
        },

        label: {
            display: "block",
            marginBottom: "8px",
            color: "#55484b",
            fontSize: "14px",
            fontWeight: "600",
        },

        input: {
            width: "100%",
            height: "50px",
            padding: "0 15px",
            boxSizing: "border-box",
            border: "1px solid #e4d8da",
            borderRadius: "12px",
            outline: "none",
            fontSize: "15px",
            color: "#3f3436",
            backgroundColor: "#fdfafa",
        },

        passwordContainer: {
            position: "relative",
        },

        passwordInput: {
            width: "100%",
            height: "50px",
            padding: "0 55px 0 15px",
            boxSizing: "border-box",
            border: "1px solid #e4d8da",
            borderRadius: "12px",
            outline: "none",
            fontSize: "15px",
            color: "#3f3436",
            backgroundColor: "#fdfafa",
        },

        eyeButton: {
            position: "absolute",
            right: "10px",
            top: "50%",
            transform: "translateY(-50%)",
            border: "none",
            backgroundColor: "transparent",
            cursor: "pointer",
            fontSize: "20px",
            padding: "7px",
        },

        button: {
            width: "100%",
            height: "52px",
            marginTop: "10px",
            border: "none",
            borderRadius: "12px",
            background: loading
                ? "#c9a5aa"
                : "linear-gradient(135deg, #a85d69 0%, #c57c87 100%)",
            color: "#ffffff",
            fontWeight: "700",
            fontSize: "16px",
            cursor: loading ? "not-allowed" : "pointer",
            boxShadow: "0 8px 20px rgba(183, 110, 121, 0.28)",
        },

        footer: {
            textAlign: "center",
            color: "#9c8a8d",
            fontSize: "12px",
            marginTop: "28px",
        },
    };

    return (
        <div style={styles.page}>
            <div style={styles.card}>

                <div style={styles.logoContainer}>
                    <div style={styles.logo}>N</div>

                    <h1 style={styles.title}>
                        Nail<span style={styles.brand}>uxe</span>
                    </h1>

                    <p style={styles.subtitle}>
                        Sistema de administración del Spa
                        <br />
                        Ingresa para continuar
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            Correo electrónico
                        </label>

                        <input
                            style={styles.input}
                            type="email"
                            name="email"
                            value={form.email}
                            placeholder="ejemplo@correo.com"
                            onChange={handleChange}
                            required
                            autoComplete="email"
                        />
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            Contraseña
                        </label>

                        <div style={styles.passwordContainer}>
                            <input
                                style={styles.passwordInput}
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={form.password}
                                placeholder="Ingresa tu contraseña"
                                onChange={handleChange}
                                required
                                autoComplete="current-password"
                            />

                            <button
                                type="button"
                                style={styles.eyeButton}
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                aria-label={
                                    showPassword
                                        ? "Ocultar contraseña"
                                        : "Mostrar contraseña"
                                }
                            >
                                {showPassword ? "🙈" : "👁️"}
                            </button>
                        </div>
                    </div>

                    <button
                        style={styles.button}
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Ingresando..."
                            : "Iniciar sesión"}
                    </button>
                </form>

                <div style={styles.footer}>
                    © 2026 Nailuxe Spa Manager
                    <br />
                    Administración segura
                </div>
            </div>
        </div>
    );
}

export default Login;