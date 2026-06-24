import { Component, OnInit, inject } from '@angular/core';
import { ReservacionService } from '../../service/reservacion.service';
import { AuthService } from '../../service/auth.service';
import { Reservacion } from '../../models/reservacion';
import { NgIf, NgFor, DatePipe } from '@angular/common';
import { FormReservacionComponent } from '../form-reservacion/form-reservacion.component';

@Component({
  selector: 'app-lista-reservaciones',
  standalone: true,
  imports: [NgIf, NgFor, DatePipe, FormReservacionComponent],
  templateUrl: './lista-reservaciones.component.html',
  styleUrl: './lista-reservaciones.component.css'
})
export class ListaReservacionesComponent implements OnInit {
  reservaciones: Reservacion[] = [];
  isLoading = false;
  errorMessage = '';

  mostrarFormulario = false;
  reservacionSeleccionada: Reservacion | null = null;

  authService = inject(AuthService);
  private reservacionService = inject(ReservacionService);

  ngOnInit(): void {
    this.cargarReservaciones();
  }

  cargarReservaciones(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    if (this.authService.isAdmin()) {
      this.reservacionService.listarTodas().subscribe({
        next: (data) => {
          this.reservaciones = data;
          this.isLoading = false;
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = this.authService.obtenerMensajeError(err);
        }
      });
    } else {
      const usuarioId = this.authService.getUsuarioActual()?.idUsuario;
      if (usuarioId) {
        this.reservacionService.listarPorUsuario(usuarioId).subscribe({
          next: (data) => {
            this.reservaciones = data;
            this.isLoading = false;
          },
          error: (err) => {
            this.isLoading = false;
            this.errorMessage = this.authService.obtenerMensajeError(err);
          }
        });
      } else {
        this.isLoading = false;
        this.errorMessage = 'No se pudo identificar al usuario activo.';
      }
    }
  }

  abrirFormularioCrear(): void {
    this.reservacionSeleccionada = null;
    this.mostrarFormulario = true;
  }

  abrirFormularioEditar(reservacion: Reservacion): void {
    this.reservacionSeleccionada = reservacion;
    this.mostrarFormulario = true;
  }

  cerrarFormulario(): void {
    this.mostrarFormulario = false;
    this.reservacionSeleccionada = null;
  }

  guardarReservacion(event: { isEdit: boolean, data: any }): void {
    this.isLoading = true;
    this.errorMessage = '';

    if (event.isEdit && this.reservacionSeleccionada) {
      this.reservacionService.actualizarReservacion(this.reservacionSeleccionada.idReservacion, event.data).subscribe({
        next: () => {
          this.cerrarFormulario();
          this.cargarReservaciones();
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = this.authService.obtenerMensajeError(err);
        }
      });
    } else {
      this.reservacionService.crearReservacion(event.data).subscribe({
        next: () => {
          this.cerrarFormulario();
          this.cargarReservaciones();
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = this.authService.obtenerMensajeError(err);
        }
      });
    }
  }

  cancelarReservacion(id: number): void {
    if (confirm('¿Estás seguro de que deseas cancelar esta reservación?')) {
      this.isLoading = true;
      this.errorMessage = '';
      this.reservacionService.cancelarReservacion(id).subscribe({
        next: () => {
          this.cargarReservaciones();
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = this.authService.obtenerMensajeError(err);
        }
      });
    }
  }

  eliminarReservacion(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar permanentemente esta reservación?')) {
      this.isLoading = true;
      this.errorMessage = '';
      this.reservacionService.eliminarReservacion(id).subscribe({
        next: () => {
          this.cargarReservaciones();
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = this.authService.obtenerMensajeError(err);
        }
      });
    }
  }
}
