import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-permission-create',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './permission-create.html',
  styleUrl: './permission-create.css',
})
export class PermissionCreate {
  private fb = inject(FormBuilder);

  public permissionForm = this.fb.group({
    permissionName: ['', Validators.required],
    displayName: ['', Validators.required],
    permissionCode: ['', Validators.required],
    description: [''],
    status: ['', Validators.required],
  });
}
