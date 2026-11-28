import {
    BrowserRouter,
    Routes,
    Route,
} from "react-router-dom";

import Login from "../pages/Login/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import Clientes from "../pages/Clientes/Clientes";
import Categorias from "../pages/Categorias/Categorias";
import Empleados from "../pages/Empleados/Empleados";
import Servicios from "../pages/Servicios/Servicios";
import Productos from "../pages/Productos/Productos";
import Disenos from "../pages/Disenos/Disenos";
import Citas from "../pages/Citas/Citas";
import Ventas from "../pages/Ventas/Ventas";
import Caja from "../pages/Caja/Caja";
import VentasPOS from "../pages/VentasPOS/VentasPOS";
import Home from "../pages/Web/Home";
import DisenosPage from "../pages/Web/Disenos";
import ProductosPage from "../pages/Web/Productos";
import ProductoDetallePage from "../pages/Web/ProductoDetalle";
import ServiciosPage from "../pages/Web/Servicios";
import ReservarPage from "../pages/Web/Reservar";
import NosotrosPage from "../pages/Web/Nosotros";
import ContactoPage from "../pages/Web/Contacto";

import AdminLayout from "../layouts/AdminLayout";
import ProtectedRoute from "./ProtectedRoute";

function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/home" element={<Home />} />
                <Route path="/disenos" element={<DisenosPage />} />
                <Route path="/productos" element={<ProductosPage />} />
                <Route path="/productos/:id" element={<ProductoDetallePage />} />
                <Route path="/servicios" element={<ServiciosPage />} />
                <Route path="/reservar" element={<ReservarPage />} />
                <Route path="/nosotros" element={<NosotrosPage />} />
                <Route path="/contacto" element={<ContactoPage />} />

                <Route
                    element={
                        <ProtectedRoute>
                            <AdminLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/clientes" element={<Clientes />} />
                    <Route path="/empleados" element={<Empleados />} />
                    <Route path="/categorias" element={<Categorias />} />
                    <Route path="/servicios" element={<Servicios />} />
                    <Route path="/productos" element={<Productos />} />
                    <Route path="/disenos" element={<Disenos />} />
                    <Route path="/citas" element={<Citas />} />
                    <Route path="/ventas" element={<Ventas />} />
                    <Route path="/caja" element={<Caja />} />
                    <Route path="/ventas-pos" element={<VentasPOS />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default AppRouter;