import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cuarto, CreateCuarto, UpdateCuarto } from '../models/cuarto';

@Injectable({
  providedIn: 'root'
})
export class CuartoService {
  private apiUrl = 'http://localhost:8080/api/v1/cuartos';

  constructor(private http: HttpClient) { }

  listarCuartos(): Observable<Cuarto[]> {
    return this.http.get<Cuarto[]>(this.apiUrl);
  }

  listarDisponibles(): Observable<Cuarto[]> {
    return this.http.get<Cuarto[]>(`${this.apiUrl}/disponibles`);
  }

  buscarPorId(id: number): Observable<Cuarto> {
    return this.http.get<Cuarto>(`${this.apiUrl}/${id}`);
  }

  crearCuarto(data: CreateCuarto): Observable<Cuarto> {
    return this.http.post<Cuarto>(this.apiUrl, data);
  }

  actualizarCuarto(id: number, data: UpdateCuarto): Observable<Cuarto> {
    return this.http.put<Cuarto>(`${this.apiUrl}/${id}`, data);
  }

  cambiarDisponibilidad(id: number, disponible: boolean): Observable<Cuarto> {
    return this.http.patch<Cuarto>(`${this.apiUrl}/${id}/disponibilidad`, { disponible });
  }

  eliminarCuarto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
