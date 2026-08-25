import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-student-create',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student-create.html',
  styleUrl: './student-create.css',
})
export class StudentCreate {
  private fb = inject(FormBuilder);

  public form = this.fb.group({
    firstName: ['', Validators.required],
    middleName: [''],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    studentId: ['', Validators.required],
    yearLevel: ['', Validators.required],
    course: ['', Validators.required],
    section: ['', Validators.required],
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.min(8), Validators.max(32)]],
    confirmPassword: ['', [Validators.required, Validators.min(8), Validators.max(32)]],
  });

  public showPassword = false;
  public showConfirmPassword = false;

  public hasAlphanumeric(): boolean {
    const password = this.form.get('password')?.value ?? '';
    return /[a-zA-Z]/.test(password) && /[0-9]/.test(password);
  }

  public hasSpecialCharacter(): boolean {
    const password = this.form.get('password')?.value ?? '';
    return /[^a-zA-Z0-9]/.test(password);
  }

  public hasEightCharacters(): boolean {
    const password = this.form.get('password')?.value ?? '';
    return password.length >= 8;
  }

  public onSubmit(): void {}
}
