import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-course-create',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './course-create.html',
  styleUrl: './course-create.css',
})
export class CourseCreate {
  private fb = inject(FormBuilder);

  public courseForm = this.fb.group({
    courseName: ['', Validators.required],
    courseCode: ['', Validators.required],
    department: ['', Validators.required],
    description: ['', Validators.required],
    status: [false],
  });
}
