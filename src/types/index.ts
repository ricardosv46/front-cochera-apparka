export interface Vehiculo {
  tipo: string;
  placa: string;
  dueno: string;
  dni: string;
  telefono: string;
  marca: string;
  modelo: string;
  casilla_tipo: string;
  casilla_numero: number;
  mes_pagado: number;
  anio_pagado: number;
  tarifa_mensual: number;
  nombre_casilla: string;
}

export interface VehiculoRequest {
  tipo: string;
  placa: string;
  dueno: string;
  dni: string;
  telefono: string;
  marca: string;
  modelo: string;
  mes_pagado?: number;
  anio_pagado?: number;
}

export interface Casilla {
  nombre: string;
  estado: string;
  placa: string | null;
  dueno: string | null;
}

export interface CasillasResponse {
  carros: Casilla[];
  motos: Casilla[];
}

export interface PagoRequest {
  placa: string;
  mes: number;
  anio: number;
}

export interface DeudoresRequest {
  mes_actual: number;
  anio_actual: number;
}

export interface Deudor {
  placa: string;
  dueno: string;
  casilla: string;
  tarifa: number;
  mes_pagado: number;
  anio_pagado: number;
}

export interface DeudoresResponse {
  carros: Deudor[];
  motos: Deudor[];
}

export interface Resumen {
  carros: {
    ocupadas: number;
    libres: number;
    total: number;
  };
  motos: {
    ocupadas: number;
    libres: number;
    total: number;
  };
  recaudacion_mensual_teorica: number;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  state: boolean;
  user: string;
}

