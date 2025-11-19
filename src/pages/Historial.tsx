import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { vehiculosService } from '../services/vehiculosService';

export const Historial = () => {
  const navigate = useNavigate();

  const { data: historial, isLoading } = useQuery({
    queryKey: ['historial'],
    queryFn: () => vehiculosService.obtenerHistorial(),
  });

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800">Historial de Movimientos</h2>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
          >
            Volver
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          {isLoading ? (
            <div className="text-center py-8">Cargando...</div>
          ) : historial && historial.length > 0 ? (
            <div className="space-y-2">
              {historial.map((movimiento, index) => (
                <div key={index} className="border-b pb-2 text-gray-700">
                  {movimiento}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No hay movimientos registrados</p>
          )}
        </div>
      </div>
    </div>
  );
};

