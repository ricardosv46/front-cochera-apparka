import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { vehiculosService } from "../services/vehiculosService";

export const Casillas = () => {
  const navigate = useNavigate();

  const { data: casillas, isLoading } = useQuery({
    queryKey: ["casillas"],
    queryFn: () => vehiculosService.obtenerCasillas(),
  });

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800">
            Estado de Casillas
          </h2>
          <button
            onClick={() => navigate("/dashboard")}
            className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
          >
            Volver
          </button>
        </div>

        {isLoading ? (
          <div className="text-center py-8">Cargando...</div>
        ) : (
          <>
            <div className="mb-8">
              <h3 className="text-2xl font-semibold mb-4">Carros (C1 - C40)</h3>
              <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
                {casillas?.carros.map((casilla) => (
                  <div
                    key={casilla.nombre}
                    className={`p-3 rounded text-center text-sm ${
                      casilla.estado === "OCUPADA"
                        ? "bg-red-200 text-red-800"
                        : "bg-green-200 text-green-800"
                    }`}
                  >
                    <div className="font-bold">{casilla.nombre}</div>
                    <div className="text-xs mt-1">
                      {casilla.estado === "OCUPADA" ? casilla.placa : "LIBRE"}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4">Motos (M1 - M10)</h3>
              <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
                {casillas?.motos.map((casilla) => (
                  <div
                    key={casilla.nombre}
                    className={`p-3 rounded text-center text-sm ${
                      casilla.estado === "OCUPADA"
                        ? "bg-red-200 text-red-800"
                        : "bg-green-200 text-green-800"
                    }`}
                  >
                    <div className="font-bold">{casilla.nombre}</div>
                    <div className="text-xs mt-1">
                      {casilla.estado === "OCUPADA" ? casilla.placa : "LIBRE"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
