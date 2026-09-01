import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-role-create',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './role-create.html',
  styleUrl: './role-create.css',
})
export class RoleCreate {
  private fb = inject(FormBuilder);

  permissions = [
    {
      id: 1,
      permissionName: 'Create User',
      permissionCode: 'USER_CREATE',
      allowed: false,
    },
    {
      id: 2,
      permissionName: 'View User',
      permissionCode: 'USER_VIEW',
      allowed: false,
    },
    {
      id: 3,
      permissionName: 'Update User',
      permissionCode: 'USER_UPDATE',
      allowed: false,
    },
    {
      id: 4,
      permissionName: 'Delete User',
      permissionCode: 'USER_DELETE',
      allowed: false,
    },

    {
      id: 5,
      permissionName: 'Create Student',
      permissionCode: 'STUDENT_CREATE',
      allowed: false,
    },
    {
      id: 6,
      permissionName: 'View Student',
      permissionCode: 'STUDENT_VIEW',
      allowed: false,
    },
    {
      id: 7,
      permissionName: 'Update Student',
      permissionCode: 'STUDENT_UPDATE',
      allowed: false,
    },
    {
      id: 8,
      permissionName: 'Delete Student',
      permissionCode: 'STUDENT_DELETE',
      allowed: false,
    },

    {
      id: 9,
      permissionName: 'Create Professor',
      permissionCode: 'PROFESSOR_CREATE',
      allowed: false,
    },
    {
      id: 10,
      permissionName: 'View Professor',
      permissionCode: 'PROFESSOR_VIEW',
      allowed: false,
    },
    {
      id: 11,
      permissionName: 'Update Professor',
      permissionCode: 'PROFESSOR_UPDATE',
      allowed: false,
    },
    {
      id: 12,
      permissionName: 'Delete Professor',
      permissionCode: 'PROFESSOR_DELETE',
      allowed: false,
    },

    {
      id: 13,
      permissionName: 'Create Role',
      permissionCode: 'ROLE_CREATE',
      allowed: false,
    },
    {
      id: 14,
      permissionName: 'View Role',
      permissionCode: 'ROLE_VIEW',
      allowed: false,
    },
    {
      id: 15,
      permissionName: 'Update Role',
      permissionCode: 'ROLE_UPDATE',
      allowed: false,
    },
    {
      id: 16,
      permissionName: 'Delete Role',
      permissionCode: 'ROLE_DELETE',
      allowed: false,
    },

    {
      id: 17,
      permissionName: 'Create Permission',
      permissionCode: 'PERMISSION_CREATE',
      allowed: false,
    },
    {
      id: 18,
      permissionName: 'View Permission',
      permissionCode: 'PERMISSION_VIEW',
      allowed: false,
    },
  ];

  roleForm = this.fb.group({
    roleName: ['', Validators.required],
    roleCode: ['', Validators.required],
    description: ['', Validators.required],
    status: ['', Validators.required],
  });
}
