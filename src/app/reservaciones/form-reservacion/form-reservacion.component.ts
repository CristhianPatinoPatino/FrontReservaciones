import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Reservacion, CreateReservacion, UpdateReservacion } from '../../models/reservacion';
import { CuartoService } from '../../service/cuarto.service';
import { AuthService } from '../../service/auth.service';
import { Cuarto } from '../../models/cuarto';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-form-reservacion',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, NgFor],
  templateUrl: './form-reservacion.component.html',
  styleUrl: './form-reservacion.component.css'
})
export class FormReservacionComponent implements OnInit, OnChanges {
  @Input() reservacionAEditar: Reservacion | null = null;
  @Output() formSubmit = new EventEmitter<{ isEdit: boolean, data: any }>();
  @Output() formCancel = new EventEmitter<void>();

  reservacionForm: FormGroup;
  cuartosDisponibles: Cuarto[] = [];
  
  private fb = inject(FormBuilder);
  private cuartoService = inject(CuartoService);
  private authService = inject(AuthService);

  constructor() {
    this.reservacionForm = this.fb.group({
      idCuarto: [null, Validators.required],
      fechaEntrada: ['', Validators.required],
      fechaSalida: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.cargarCuartosDisponibles();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['reservacionAEditar'] && this.reservacionAEditar) {
      this.reservacionForm.patchValue({
        idCuarto: this.reservacionAEditar.idCuarto,
        fechaEntrada: this.reservacionAEditar.fechaEntrada,
        fechaSalida: this.reservacionAEditar.fechaSalida
      });
      this.reservacionForm.get('idCuarto')?.disable();
    } else if (changes['reservacionAEditar'] && !this.reservacionAEditar) {
      this.reservacionForm.reset();
      this.reservacionForm.get('idCuarto')?.enable();
    }
  }

  cargarCuartosDisponibles(): void {
    this.cuartoService.listarDisponibles().subscribe({
      next: (data) => this.cuartosDisponibles = data,
      error: (err) => console.error('Error cargando cuartos', err)
    });
  }

  onSubmit() {
    if (this.reservacionForm.invalid) {
      this.reservacionForm.markAllAsTouched();
      return;
    }

    const valores = this.reservacionForm.getRawValue();
    
    if (new Date(valores.fechaSalida) <= new Date(valores.fechaEntrada)) {
      alert('La fecha de salida debe ser posterior a la fecha de entrada.');
      return;
    }

    const isEdit = !!this.reservacionAEditar;
    let data;

    if (isEdit) {
      data = {
        fechaEntrada: valores.fechaEntrada,
        fechaSalida: valores.fechaSalida
      } as UpdateReservacion;
    } else {
      const usuarioId = this.authService.getUsuarioActual()?.idUsuario;
      if (!usuarioId) {
        alert('No se pudo determinar el usuario actual.');
        return;
      }

      data = {
        idUsuario: usuarioId,
        idCuarto: valores.idCuarto,
        fechaEntrada: valores.fechaEntrada,
        fechaSalida: valores.fechaSalida
      } as CreateReservacion;
    }

    this.formSubmit.emit({ isEdit, data });
  }

  onCancel() {
    this.reservacionForm.reset();
    this.reservacionForm.get('idCuarto')?.enable();
    this.formCancel.emit();
  }
}
