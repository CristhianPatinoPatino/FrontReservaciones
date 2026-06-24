import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { UsuarioSesion } from '../models/usuario-sesion';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/v1/auth';
  private SESSION_USER_KEY = 'usuarioActual';
  private SESSION_AUTH_KEY = 'authHeader';

  constructor(private http: HttpClient) { }

  login(username: string, password: string): Observable<UsuarioSesion> {
    const authString = btoa(`${username}:${password}`);
    const headers = new HttpHeaders({
      'Authorization': `Basic ${authString}`
    });

    return this.http.get<UsuarioSesion>(`${this.apiUrl}/me`, { headers }).pipe(
      tap(usuario => {
        sessionStorage.setItem(this.SESSION_AUTH_KEY, `Basic ${authString}`);
        sessionStorage.setItem(this.SESSION_USER_KEY, JSON.stringify(usuario));
      })
    );
  }

  logout(): void {
    sessionStorage.removeItem(this.SESSION_AUTH_KEY);
    sessionStorage.removeItem(this.SESSION_USER_KEY);
  }

  getUsuarioActual(): UsuarioSesion | null {
    const userStr = sessionStorage.getItem(this.SESSION_USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  }

  getAuthHeader(): string | null {
    return sessionStorage.getItem(this.SESSION_AUTH_KEY);
  }

  isAuthenticated(): boolean {
    return this.getAuthHeader() !== null && this.getUsuarioActual() !== null;
  }

  isAdmin(): boolean {
    const user = this.getUsuarioActual();
    return user ? user.roles.includes('ROLE_ADMIN') : false;
  }

  isUser(): boolean {
    const user = this.getUsuarioActual();
    return user ? user.roles.includes('ROLE_USER') : false;
  }

  obtenerMensajeError(error: any): string {
    if (error.error && error.error.message) {
      return error.error.message;
    }
    if (error.status === 401) {
      return 'Credenciales inválidas o sesión expirada.';
    }
    if (error.status === 403) {
      return 'No tienes permisos para realizar esta acción.';
    }
    if (error.status === 404) {
      return 'Recurso no encontrado.';
    }
    if (error.status === 400) {
      return 'Error de validación o regla de negocio.';
    }
    return 'Error inesperado del servidor. Por favor, intenta más tarde.';
  }
}
