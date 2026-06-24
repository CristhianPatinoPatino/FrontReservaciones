export interface Reservacion {
  idReservacion: number;
  idUsuario: number;
  idCuarto: number;
  fechaEntrada: string;
  fechaSalida: string;
  estado: string;
  fechaCreacion: string;
}

export interface CreateReservacion {
  idUsuario: number;
  idCuarto: number;
  fechaEntrada: string;
  fechaSalida: string;
}

export interface UpdateReservacion {
  fechaEntrada: string;
  fechaSalida: string;
}
