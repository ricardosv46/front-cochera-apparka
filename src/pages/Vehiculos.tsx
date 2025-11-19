import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import { vehiculosService } from "../services/vehiculosService";
import { useDebounce } from "../hooks/useDebounce";
import type { VehiculoRequest } from "../types";

export const Vehiculos = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [searchPlaca, setSearchPlaca] = useState("");
  // Debounce del valor de búsqueda - espera 500ms después de que el usuario deje de escribir
  const debouncedSearchPlaca = useDebounce(searchPlaca, 500);
  const [vehiculo, setVehiculo] = useState<VehiculoRequest>({
    tipo: "CARRO",
    placa: "",
    dueno: "",
    dni: "",
    telefono: "",
    marca: "",
    modelo: "",
    mes_pagado: 0,
    anio_pagado: 2024,
  });

  const { data: vehiculoEncontrado, isLoading: isLoadingSearch } = useQuery({
    queryKey: ["vehiculo", debouncedSearchPlaca],
    queryFn: () => vehiculosService.buscarPorPlaca(debouncedSearchPlaca),
    enabled: debouncedSearchPlaca.length > 0,
    retry: false, // No reintentar si falla (puede ser que no exista el vehículo)
  });

  const registrarMutation = useMutation({
    mutationFn: vehiculosService.registrarVehiculo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resumen"] });
      queryClient.invalidateQueries({ queryKey: ["casillas"] });
      alert("Vehículo registrado exitosamente");
      setShowForm(false);
      setVehiculo({
        tipo: "CARRO",
        placa: "",
        dueno: "",
        dni: "",
        telefono: "",
        marca: "",
        modelo: "",
        mes_pagado: 0,
        anio_pagado: 2024,
      });
    },
    onError: (error: AxiosError<{ detail: string }>) => {
      alert(error.response?.data?.detail || "Error al registrar vehículo");
    },
  });

  const eliminarMutation = useMutation({
    mutationFn: vehiculosService.eliminarVehiculo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resumen"] });
      queryClient.invalidateQueries({ queryKey: ["casillas"] });
      alert("Vehículo eliminado exitosamente");
      setSearchPlaca("");
    },
    onError: (error: AxiosError<{ detail: string }>) => {
      alert(error.response?.data?.detail || "Error al eliminar vehículo");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registrarMutation.mutate(vehiculo);
  };

  const handleEliminar = () => {
    if (
      vehiculoEncontrado &&
      confirm(`¿Eliminar vehículo ${vehiculoEncontrado.placa}?`)
    ) {
      eliminarMutation.mutate(vehiculoEncontrado.placa);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800">
            Gestión de Vehículos
          </h2>
          <button
            onClick={() => navigate("/dashboard")}
            className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
          >
            Volver
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">
            Buscar Vehículo por Placa
          </h3>
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchPlaca}
                onChange={(e) => setSearchPlaca(e.target.value.toUpperCase())}
                placeholder="Ingrese la placa (búsqueda automática)"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              {isLoadingSearch && searchPlaca && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                </div>
              )}
            </div>
            {vehiculoEncontrado && (
              <button
                onClick={handleEliminar}
                className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 disabled:bg-gray-400"
                disabled={eliminarMutation.isPending}
              >
                Eliminar
              </button>
            )}
          </div>
          {searchPlaca && !debouncedSearchPlaca && (
            <div className="mt-4 text-sm text-gray-500 italic">
              Escribiendo...
            </div>
          )}
          {debouncedSearchPlaca && isLoadingSearch && (
            <div className="mt-4 text-sm text-gray-500">
              Buscando vehículo...
            </div>
          )}
          {debouncedSearchPlaca && !isLoadingSearch && vehiculoEncontrado && (
            <div className="mt-4 p-4 bg-blue-50 rounded-md border border-blue-200">
              <p>
                <strong>Placa:</strong> {vehiculoEncontrado.placa}
              </p>
              <p>
                <strong>Dueño:</strong> {vehiculoEncontrado.dueno}
              </p>
              <p>
                <strong>Tipo:</strong> {vehiculoEncontrado.tipo}
              </p>
              <p>
                <strong>Casilla:</strong> {vehiculoEncontrado.nombre_casilla}
              </p>
              <p>
                <strong>Último Pago:</strong> {vehiculoEncontrado.mes_pagado}/
                {vehiculoEncontrado.anio_pagado}
              </p>
            </div>
          )}
          {debouncedSearchPlaca && !isLoadingSearch && !vehiculoEncontrado && (
            <div className="mt-4 p-4 bg-yellow-50 rounded-md border border-yellow-200 text-yellow-800">
              No se encontró ningún vehículo con la placa "
              {debouncedSearchPlaca}"
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">Registrar Nuevo Vehículo</h3>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              {showForm ? "Ocultar" : "Mostrar Formulario"}
            </button>
          </div>

          {showForm && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Tipo</label>
                  <select
                    value={vehiculo.tipo}
                    onChange={(e) =>
                      setVehiculo({ ...vehiculo, tipo: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="CARRO">Carro</option>
                    <option value="MOTO">Moto</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Placa *
                  </label>
                  <input
                    type="text"
                    value={vehiculo.placa}
                    onChange={(e) =>
                      setVehiculo({
                        ...vehiculo,
                        placa: e.target.value.toUpperCase(),
                      })
                    }
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Dueño *
                  </label>
                  <input
                    type="text"
                    value={vehiculo.dueno}
                    onChange={(e) =>
                      setVehiculo({ ...vehiculo, dueno: e.target.value })
                    }
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    DNI *
                  </label>
                  <input
                    type="text"
                    value={vehiculo.dni}
                    onChange={(e) =>
                      setVehiculo({ ...vehiculo, dni: e.target.value })
                    }
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Teléfono *
                  </label>
                  <input
                    type="text"
                    value={vehiculo.telefono}
                    onChange={(e) =>
                      setVehiculo({ ...vehiculo, telefono: e.target.value })
                    }
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Marca *
                  </label>
                  <input
                    type="text"
                    value={vehiculo.marca}
                    onChange={(e) =>
                      setVehiculo({ ...vehiculo, marca: e.target.value })
                    }
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Modelo *
                  </label>
                  <input
                    type="text"
                    value={vehiculo.modelo}
                    onChange={(e) =>
                      setVehiculo({ ...vehiculo, modelo: e.target.value })
                    }
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Mes Pagado
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="12"
                    value={vehiculo.mes_pagado}
                    onChange={(e) =>
                      setVehiculo({
                        ...vehiculo,
                        mes_pagado: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Año Pagado
                  </label>
                  <input
                    type="number"
                    min="2000"
                    max="2100"
                    value={vehiculo.anio_pagado}
                    onChange={(e) =>
                      setVehiculo({
                        ...vehiculo,
                        anio_pagado: parseInt(e.target.value) || 2024,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={registrarMutation.isPending}
                className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:bg-gray-400"
              >
                {registrarMutation.isPending
                  ? "Registrando..."
                  : "Registrar Vehículo"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
