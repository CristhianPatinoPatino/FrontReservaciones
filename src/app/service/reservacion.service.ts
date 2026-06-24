import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Reservacion, CreateReservacion, UpdateReservacion } from '../models/reservacion';

@Injectable({
  providedIn: 'root'
})
export class ReservacionService {
  private apiUrl = 'http://localhost:8080/api/v1/reservaciones';

  constructor(private http: HttpClient) { }

  crearReservacion(data: CreateReservacion): Observable<Reservacion> {
    return this.http.post<Reservacion>(this.apiUrl, data);
  }

  listarTodas(): Observable<Reservacion[]> {
    return this.http.get<Reservacion[]>(this.apiUrl);
  }

  buscarPorId(id: number): Observable<Reservacion> {
    return this.http.get<Reservacion>(`${this.apiUrl}/${id}`);
  }

  listarPorUsuario(idUsuario: number): Observable<Reservacion[]> {
    return this.http.get<Reservacion[]>(`${this.apiUrl}/usuario/${idUsuario}`);
  }

  listarPorCuarto(idCuarto: number): Observable<Reservacion[]> {
    return this.http.get<Reservacion[]>(`${this.apiUrl}/cuarto/${idCuarto}`);
  }

  actualizarReservacion(id: number, data: UpdateReservacion): Observable<Reservacion> {
    return this.http.put<Reservacion>(`${this.apiUrl}/${id}`, data);
  }

  cancelarReservacion(id: number): Observable<Reservacion> {
    return this.http.patch<Reservacion>(`${this.apiUrl}/${id}/cancelar`, {});
  }

  eliminarReservacion(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
