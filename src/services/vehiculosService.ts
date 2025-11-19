import { api } from "../config/axios";
import type {
  Vehiculo,
  VehiculoRequest,
  PagoRequest,
  DeudoresRequest,
  DeudoresResponse,
  Resumen,
  CasillasResponse,
  LoginRequest,
  LoginResponse,
} from "../types";

export const vehiculosService = {
  // Login
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const { data } = await api.post<LoginResponse>("/login", credentials);
    return data;
  },

  // Registrar un nuevo vehículo
  registrarVehiculo: async (vehiculo: VehiculoRequest): Promise<Vehiculo> => {
    const { data } = await api.post<Vehiculo>("/vehiculos", vehiculo);
    return data;
  },

  // Buscar vehículo por placa
  buscarPorPlaca: async (placa: string): Promise<Vehiculo> => {
    const { data } = await api.get<Vehiculo>(`/vehiculos/${placa}`);
    return data;
  },

  // Eliminar vehículo
  eliminarVehiculo: async (
    placa: string
  ): Promise<{ message: string; state: boolean }> => {
    const { data } = await api.delete<{ message: string; state: boolean }>(
      `/vehiculos/${placa}`
    );
    return data;
  },

  // Obtener todas las casillas
  obtenerCasillas: async (): Promise<CasillasResponse> => {
    const { data } = await api.get<CasillasResponse>("/casillas");
    return data;
  },

  // Obtener casillas libres
  obtenerCasillasLibres: async (): Promise<{
    carros: string[];
    motos: string[];
  }> => {
    const { data } = await api.get<{ carros: string[]; motos: string[] }>(
      "/casillas/libres"
    );
    return data;
  },

  // Registrar pago
  registrarPago: async (
    pago: PagoRequest
  ): Promise<{ message: string; state: boolean }> => {
    const { data } = await api.post<{ message: string; state: boolean }>(
      "/pagos",
      pago
    );
    return data;
  },

  // Obtener deudores
  obtenerDeudores: async (
    request: DeudoresRequest
  ): Promise<DeudoresResponse> => {
    const { data } = await api.post<DeudoresResponse>("/deudores", request);
    return data;
  },

  // Obtener resumen
  obtenerResumen: async (): Promise<Resumen> => {
    const { data } = await api.get<Resumen>("/resumen");
    return data;
  },

  // Obtener historial
  obtenerHistorial: async (): Promise<string[]> => {
    const { data } = await api.get<{ historial: string[] }>("/historial");
    return data.historial;
  },
};
