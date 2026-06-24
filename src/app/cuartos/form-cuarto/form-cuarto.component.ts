import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Cuarto, CreateCuarto, UpdateCuarto } from '../../models/cuarto';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-form-cuarto',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './form-cuarto.component.html',
  styleUrl: './form-cuarto.component.css'
})
export class FormCuartoComponent implements OnChanges {
  @Input() cuartoAEditar: Cuarto | null = null;
  @Output() formSubmit = new EventEmitter<{ isEdit: boolean, data: any }>();
  @Output() formCancel = new EventEmitter<void>();

  cuartoForm: FormGroup;
  private fb = inject(FormBuilder);

  constructor() {
    this.cuartoForm = this.fb.group({
      tipo: ['', Validators.required],
      numero: [null, [Validators.required, Validators.min(1)]],
      precio: [null, [Validators.required, Validators.min(1)]],
      numeroCamas: [null, [Validators.required, Validators.min(1)]]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['cuartoAEditar'] && this.cuartoAEditar) {
      this.cuartoForm.patchValue({
        tipo: this.cuartoAEditar.tipo,
        numero: this.cuartoAEditar.numero,
        precio: this.cuartoAEditar.precio,
        numeroCamas: this.cuartoAEditar.numeroCamas
      });
    } else if (changes['cuartoAEditar'] && !this.cuartoAEditar) {
      this.cuartoForm.reset({
        tipo: ''
      });
    }
  }

  onSubmit() {
    if (this.cuartoForm.invalid) {
      this.cuartoForm.markAllAsTouched();
      return;
    }

    const formData = this.cuartoForm.value;
    const isEdit = !!this.cuartoAEditar;

    this.formSubmit.emit({ isEdit, data: formData });
  }

  onCancel() {
    this.cuartoForm.reset({ tipo: '' });
    this.formCancel.emit();
  }
}
