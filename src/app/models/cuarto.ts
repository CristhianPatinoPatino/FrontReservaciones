export interface Cuarto {
  id: number;
  tipo: string;
  numero: number;
  precio: number;
  numeroCamas: number;
  disponible: boolean;
}

export interface CreateCuarto {
  tipo: string;
  numero: number;
  precio: number;
  numeroCamas: number;
}

export interface UpdateCuarto {
  tipo: string;
  numero: number;
  precio: number;
  numeroCamas: number;
}
