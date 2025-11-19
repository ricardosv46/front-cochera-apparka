import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { vehiculosService } from '../services/vehiculosService';

export const Deudores = () => {
  const navigate = useNavigate();
  const [mesActual, setMesActual] = useState(new Date().getMonth() + 1);
  const [anioActual, setAnioActual] = useState(new Date().getFullYear());

  const { data: deudores, isLoading } = useQuery({
    queryKey: ['deudores', mesActual, anioActual],
    queryFn: () => vehiculosService.obtenerDeudores({ mes_actual: mesActual, anio_actual: anioActual }),
  });

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800">Deudores</h2>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
          >
            Volver
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Mes de Referencia</label>
              <select
                value={mesActual}
                onChange={(e) => setMesActual(parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-md"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((mes) => (
                  <option key={mes} value={mes}>
                    {mes}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Año de Referencia</label>
              <input
                type="number"
                min="2000"
                max="2100"
                value={anioActual}
                onChange={(e) => setAnioActual(parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-md"
              />
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-8">Cargando...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-4 text-red-600">
                Deudores - Carros ({deudores?.carros.length || 0})
              </h3>
              {deudores?.carros.length === 0 ? (
                <p className="text-gray-500">No hay deudores</p>
              ) : (
                <div className="space-y-3">
                  {deudores?.carros.map((deudor, index) => (
                    <div key={index} className="border-b pb-3">
                      <p><strong>Placa:</strong> {deudor.placa}</p>
                      <p><strong>Dueño:</strong> {deudor.dueno}</p>
                      <p><strong>Casilla:</strong> {deudor.casilla}</p>
                      <p><strong>Último Pago:</strong> {deudor.mes_pagado}/{deudor.anio_pagado}</p>
                      <p><strong>Tarifa:</strong> S/ {deudor.tarifa}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-4 text-red-600">
                Deudores - Motos ({deudores?.motos.length || 0})
              </h3>
              {deudores?.motos.length === 0 ? (
                <p className="text-gray-500">No hay deudores</p>
              ) : (
                <div className="space-y-3">
                  {deudores?.motos.map((deudor, index) => (
                    <div key={index} className="border-b pb-3">
                      <p><strong>Placa:</strong> {deudor.placa}</p>
                      <p><strong>Dueño:</strong> {deudor.dueno}</p>
                      <p><strong>Casilla:</strong> {deudor.casilla}</p>
                      <p><strong>Último Pago:</strong> {deudor.mes_pagado}/{deudor.anio_pagado}</p>
                      <p><strong>Tarifa:</strong> S/ {deudor.tarifa}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

