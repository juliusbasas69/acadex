import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';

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
    zoom: [''],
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

  imagePreview = '';

  showCropper = false;

  cropSize = 320;

  imageWidth = 0;
  imageHeight = 0;

  imageX = 0;
  imageY = 0;

  zoom = 1;

  isDragging = false;

  dragStartX = 0;
  dragStartY = 0;

  croppedImage = '';

  closeCropper() {
    this.showCropper = false;
    this.imagePreview = '';
    this.zoom = 1;
    this.imageX = 0;
    this.imageY = 0;
  }

  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (!input.files?.length) {
      return;
    }

    const file = input.files[0];

    this.imagePreview = URL.createObjectURL(file);

    // Open modal immediately
    this.showCropper = true;

    const image = new Image();

    image.onload = () => {
      const scale = Math.max(this.cropSize / image.width, this.cropSize / image.height);

      this.imageWidth = image.width * scale;
      this.imageHeight = image.height * scale;

      this.imageX = (this.cropSize - this.imageWidth) / 2;
      this.imageY = (this.cropSize - this.imageHeight) / 2;

      this.zoom = 1;
    };

    image.src = this.imagePreview;
  }

  startDrag(event: MouseEvent) {
    this.isDragging = true;

    this.dragStartX = event.clientX - this.imageX;
    this.dragStartY = event.clientY - this.imageY;
  }

  onDrag(event: MouseEvent) {
    if (!this.isDragging) {
      return;
    }

    this.imageX = event.clientX - this.dragStartX;
    this.imageY = event.clientY - this.dragStartY;
  }

  stopDrag() {
    this.isDragging = false;
  }

  changeZoom(event: Event) {
    const newZoom = Number((event.target as HTMLInputElement).value);

    const centerX = 144;
    const centerY = 144;

    /*
     * Position of the image relative to the crop center
     */
    const relativeX = this.imageX - centerX;
    const relativeY = this.imageY - centerY;

    const ratio = newZoom / this.zoom;

    /*
     * Scale around the center.
     */
    this.imageX = centerX + relativeX * ratio;
    this.imageY = centerY + relativeY * ratio;

    this.imageWidth *= ratio;
    this.imageHeight *= ratio;

    this.zoom = newZoom;
  }

  saveCrop() {
    const canvas = document.createElement('canvas');

    canvas.width = 320;
    canvas.height = 320;

    const ctx = canvas.getContext('2d');

    if (!ctx) {
      return;
    }

    const image = new Image();

    image.onload = () => {
      // Convert displayed image coordinates
      // back to original image coordinates.
      const scaleX = image.width / this.imageWidth;
      const scaleY = image.height / this.imageHeight;

      const sourceX = -this.imageX * scaleX;
      const sourceY = -this.imageY * scaleY;

      const sourceWidth = 320 * scaleX;
      const sourceHeight = 320 * scaleY;

      // Circular crop
      ctx.beginPath();
      ctx.arc(160, 160, 160, 0, Math.PI * 2);
      ctx.clip();

      // Draw ONLY the 320x320 crop area
      ctx.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, 320, 320);

      this.croppedImage = canvas.toDataURL('image/png');

      this.showCropper = false;
    };

    image.src = this.imagePreview;
  }
}
