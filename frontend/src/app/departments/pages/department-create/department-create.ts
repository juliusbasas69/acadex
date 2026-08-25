import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-department-create',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './department-create.html',
  styleUrl: './department-create.css',
})
export class DepartmentCreate {
  private fb = inject(FormBuilder);

  public departmentForm = this.fb.group({
    departmentName: ['', Validators.required],
    departmentCode: ['', Validators.required],
    description: ['', Validators.required],
    status: [false],
  });

  public onSubmit(): void {}
}
