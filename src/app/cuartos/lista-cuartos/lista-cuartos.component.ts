import { Component, OnInit, inject } from '@angular/core';
import { CuartoService } from '../../service/cuarto.service';
import { AuthService } from '../../service/auth.service';
import { Cuarto } from '../../models/cuarto';
import { NgIf, NgFor, CurrencyPipe } from '@angular/common';
import { FormCuartoComponent } from '../form-cuarto/form-cuarto.component';

@Component({
  selector: 'app-lista-cuartos',
  standalone: true,
  imports: [NgIf, NgFor, CurrencyPipe, FormCuartoComponent],
  templateUrl: './lista-cuartos.component.html',
  styleUrl: './lista-cuartos.component.css'
})
export class ListaCuartosComponent implements OnInit {
  cuartos: Cuarto[] = [];
  isLoading = false;
  errorMessage = '';

  mostrarFormulario = false;
  cuartoSeleccionado: Cuarto | null = null;

  authService = inject(AuthService);
  private cuartoService = inject(CuartoService);

  ngOnInit(): void {
    this.cargarCuartos();
  }

  cargarCuartos(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.cuartoService.listarCuartos().subscribe({
      next: (data) => {
        this.cuartos = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = this.authService.obtenerMensajeError(err);
      }
    });
  }

  abrirFormularioCrear(): void {
    this.cuartoSeleccionado = null;
    this.mostrarFormulario = true;
  }

  abrirFormularioEditar(cuarto: Cuarto): void {
    this.cuartoSeleccionado = cuarto;
    this.mostrarFormulario = true;
  }

  cerrarFormulario(): void {
    this.mostrarFormulario = false;
    this.cuartoSeleccionado = null;
  }

  guardarCuarto(event: { isEdit: boolean, data: any }): void {
    this.isLoading = true;
    this.errorMessage = '';

    if (event.isEdit && this.cuartoSeleccionado) {
      this.cuartoService.actualizarCuarto(this.cuartoSeleccionado.id, event.data).subscribe({
        next: () => {
          this.cerrarFormulario();
          this.cargarCuartos();
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = this.authService.obtenerMensajeError(err);
        }
      });
    } else {
      this.cuartoService.crearCuarto(event.data).subscribe({
        next: () => {
          this.cerrarFormulario();
          this.cargarCuartos();
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = this.authService.obtenerMensajeError(err);
        }
      });
    }
  }

  cambiarDisponibilidad(id: number, actual: boolean): void {
    if (confirm(`¿Estás seguro de que deseas ${actual ? 'desactivar' : 'activar'} este cuarto?`)) {
      this.isLoading = true;
      this.errorMessage = '';
      this.cuartoService.cambiarDisponibilidad(id, !actual).subscribe({
        next: () => {
          this.cargarCuartos();
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = this.authService.obtenerMensajeError(err);
        }
      });
    }
  }

  eliminarCuarto(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar este cuarto permanentemente?')) {
      this.isLoading = true;
      this.errorMessage = '';
      this.cuartoService.eliminarCuarto(id).subscribe({
        next: () => {
          this.cargarCuartos();
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = this.authService.obtenerMensajeError(err);
        }
      });
    }
  }
}
