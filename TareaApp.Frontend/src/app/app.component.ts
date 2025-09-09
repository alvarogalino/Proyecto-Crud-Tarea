import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { Tarea } from './models/tarea';
import { TareaService } from './services/tarea.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'TareaApp.Frontend';
  tareasForm: FormGroup;
  tareas: Tarea[] = [];
  editingTarea: Tarea | null = null;

  constructor(
    private fb: FormBuilder,
    private tareaService: TareaService
  ){
    // Inicialización del formulario reactivo
    this.tareasForm = this.fb.group({
      id: [0], // Lo usamos para la edición, pero no se muestra en el formulario
      titulo: ['', Validators.required],
      descripcion: [''],
      completada: [false]
    });
  }
   ngOnInit(): void {
    this.loadTareas(); // Cargar productos al iniciar el componente
  }
  loadTareas(): void {
    this.tareaService.getTareas().subscribe(
      (data) => {
        this.tareas = data;
      },
      (error) => {
        console.error('Error al cargar tareas:', error);
      }
    );
  }

  onSubmit(): void {
    if (this.tareasForm.valid) {
      const tarea: Tarea = this.tareasForm.value;

      if (this.editingTarea) {
        // Si estamos editando, llamamos al método de actualización
        this.tareaService.updateTarea(tarea.id, tarea).subscribe(
          () => {
            console.log('Tarea actualizada con éxito');
            this.loadTareas(); // Recargar la lista
            this.resetForm(); // Limpiar y resetear el formulario
          },
          (error) => {
            console.error('Error al actualizar tarea:', error);
          }
        );
      } else {
        // Si no estamos editando, creamos una nueva tarea
        this.tareaService.createTarea(tarea).subscribe(
          () => {
            console.log('Tarea creada con éxito');
            this.loadTareas(); // Recargar la lista
            this.resetForm(); // Limpiar y resetear el formulario
          },
          (error) => {
            console.error('Error al crear tarea:', error);
          }
        );
      }
    } else {
      console.error('El formulario no es válido');
      // Opcional: Marcar todos los campos como "touched" para mostrar errores de validación
      this.tareasForm.markAllAsTouched();
    }
  }

   // Carga los datos de una tarea en el formulario para edición
  editTarea(tarea: Tarea): void {
    this.editingTarea = tarea;
    this.tareasForm.patchValue(tarea); // Llenar el formulario con los datos de la tarea
  }

  // Elimina una tarea
  deleteTarea(id: number): void {
    if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
      this.tareaService.deleteTarea(id).subscribe(
        () => {
          console.log('Tarea eliminada con éxito');
          this.loadTareas(); // Recargar la lista
        },
        (error) => {
          console.error('Error al eliminar tarea:', error);
        }
      );
    }
  }

  // Resetea el formulario y el estado de edición
  resetForm(): void {
    this.tareasForm.reset();
    this.editingTarea = null;
    // Asegurarse de que el ID se resetee a 0 o null si es necesario para nuevas creaciones
    this.tareasForm.get('id')?.setValue(0);
  }

  toggleCompletada(tarea: Tarea): void {
    // Crea una copia de la tarea para no modificar el objeto original directamente
    const updatedTarea = { ...tarea, completada: !tarea.completada };
    this.tareaService.updateTarea(updatedTarea.id, updatedTarea).subscribe(
      () => {
        console.log('Estado de tarea actualizado con éxito');
        this.loadTareas(); // Recargar la lista para reflejar el cambio
      },
      (error) => {
        console.error('Error al actualizar estado de tarea:', error);
      }
    );
  }

}
