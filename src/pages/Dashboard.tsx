import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { vehiculosService } from "../services/vehiculosService";

export const Dashboard = () => {
  const { user, logout } = useAuthStore();

  const { data: resumen, isLoading } = useQuery({
    queryKey: ["resumen"],
    queryFn: () => vehiculosService.obtenerResumen(),
  });

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">Apparkala</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Bienvenido, {user}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h2>

        {isLoading ? (
          <div className="text-center py-8">Cargando...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                Carros Ocupados
              </h3>
              <p className="text-3xl font-bold text-blue-600">
                {resumen?.carros.ocupadas || 0} / {resumen?.carros.total || 40}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                Carros Libres
              </h3>
              <p className="text-3xl font-bold text-green-600">
                {resumen?.carros.libres || 0}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                Motos Ocupadas
              </h3>
              <p className="text-3xl font-bold text-blue-600">
                {resumen?.motos.ocupadas || 0} / {resumen?.motos.total || 10}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                Motos Libres
              </h3>
              <p className="text-3xl font-bold text-green-600">
                {resumen?.motos.libres || 0}
              </p>
            </div>
          </div>
        )}

        {resumen && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Recaudación Mensual Teórica
            </h3>
            <p className="text-3xl font-bold text-purple-600">
              S/ {resumen.recaudacion_mensual_teorica.toFixed(2)}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            to="/vehiculos"
            className="bg-blue-600 text-white p-6 rounded-lg shadow hover:bg-blue-700 transition text-center"
          >
            <h3 className="text-xl font-semibold mb-2">Gestión de Vehículos</h3>
            <p className="text-blue-100">
              Registrar, buscar y eliminar vehículos
            </p>
          </Link>
          <Link
            to="/casillas"
            className="bg-green-600 text-white p-6 rounded-lg shadow hover:bg-green-700 transition text-center"
          >
            <h3 className="text-xl font-semibold mb-2">Estado de Casillas</h3>
            <p className="text-green-100">Ver estado de todas las casillas</p>
          </Link>
          <Link
            to="/pagos"
            className="bg-yellow-600 text-white p-6 rounded-lg shadow hover:bg-yellow-700 transition text-center"
          >
            <h3 className="text-xl font-semibold mb-2">Registrar Pagos</h3>
            <p className="text-yellow-100">Registrar pagos de mensualidad</p>
          </Link>
          <Link
            to="/deudores"
            className="bg-red-600 text-white p-6 rounded-lg shadow hover:bg-red-700 transition text-center"
          >
            <h3 className="text-xl font-semibold mb-2">Deudores</h3>
            <p className="text-red-100">Ver lista de deudores</p>
          </Link>
          <Link
            to="/historial"
            className="bg-purple-600 text-white p-6 rounded-lg shadow hover:bg-purple-700 transition text-center"
          >
            <h3 className="text-xl font-semibold mb-2">Historial</h3>
            <p className="text-purple-100">Ver historial de movimientos</p>
          </Link>
        </div>
      </div>
    </div>
  );
};
