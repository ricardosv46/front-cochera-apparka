import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { vehiculosService } from '../services/vehiculosService';

export const Pagos = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [pago, setPago] = useState({
    placa: '',
    mes: new Date().getMonth() + 1,
    anio: new Date().getFullYear(),
  });

  const registrarPagoMutation = useMutation({
    mutationFn: vehiculosService.registrarPago,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resumen'] });
      queryClient.invalidateQueries({ queryKey: ['casillas'] });
      alert('Pago registrado exitosamente');
      setPago({
        placa: '',
        mes: new Date().getMonth() + 1,
        anio: new Date().getFullYear(),
      });
    },
    onError: (error: any) => {
      alert(error.response?.data?.detail || 'Error al registrar pago');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registrarPagoMutation.mutate(pago);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800">Registrar Pago</h2>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
          >
            Volver
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Placa del Vehículo *</label>
              <input
                type="text"
                value={pago.placa}
                onChange={(e) => setPago({ ...pago, placa: e.target.value.toUpperCase() })}
                required
                placeholder="Ej: ABC123"
                className="w-full px-4 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Mes *</label>
                <select
                  value={pago.mes}
                  onChange={(e) => setPago({ ...pago, mes: parseInt(e.target.value) })}
                  required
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
                <label className="block text-sm font-medium mb-1">Año *</label>
                <input
                  type="number"
                  min="2000"
                  max="2100"
                  value={pago.anio}
                  onChange={(e) => setPago({ ...pago, anio: parseInt(e.target.value) })}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={registrarPagoMutation.isPending}
              className="w-full bg-yellow-600 text-white py-2 px-4 rounded-md hover:bg-yellow-700 disabled:bg-gray-400"
            >
              {registrarPagoMutation.isPending ? 'Registrando...' : 'Registrar Pago'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

