import { Routes } from '@angular/router';
import { AdminLayout } from './layouts/admin/admin-layout/admin-layout';

const studentsRoutes: Routes = [
  {
    path: 'students',
    loadComponent: () => {
      return import('./users/pages/students/student-list/student-list').then(
        (page) => page.StudentList,
      );
    },
  },
];

const professorsRoutes: Routes = [
  {
    path: 'professors',
    loadComponent: () => {
      return import('./users/pages/professors/professor-list/professor-list').then(
        (page) => page.ProfessorList,
      );
    },
  },
];

const rolesRoutes: Routes = [
  {
    path: 'roles',
    loadComponent: () => {
      return import('./roles/pages/roles/role-list/role-list').then((page) => page.RoleList);
    },
  },
];

const permissionsRoutes: Routes = [
  {
    path: 'permissions',
    loadComponent: () => {
      return import('./roles/pages/permissions/permission-list/permission-list').then(
        (page) => page.PermissionList,
      );
    },
  },
];

const adminSettingsRoutes: Routes = [
  {
    path: 'settings',
    children: [
      {
        path: '',
        loadComponent: () => {
          return import('./settings/pages/settings-home/settings-home').then(
            (page) => page.SettingsHome,
          );
        },
      },
      {
        path: 'page-settings',
        loadComponent: () => {
          return import('./settings/pages/page-settings/page-settings').then(
            (page) => page.PageSettings,
          );
        },
      },
    ],
  },
];

const logsRoutes: Routes = [
  {
    path: 'logs',
    children: [
      {
        path: 'activity-logs',
        loadComponent: () => {
          return import('./activity-logs/activity-logs').then((page) => page.ActivityLogs);
        },
      },
    ],
  },
];

const compilerRoutes = [
  {
    path: 'compiler',
    loadComponent: () => {
      return import('./compiler/compiler/compiler').then((page) => page.Compiler);
    },
  },
];

const adminRoutes: Routes = [
  {
    path: 'admin',
    component: AdminLayout,
    children: [
      ...studentsRoutes,
      ...professorsRoutes,
      ...rolesRoutes,
      ...permissionsRoutes,
      ...adminSettingsRoutes,
      ...logsRoutes,
      ...compilerRoutes,
    ],
  },
];

const userRoutes: Routes = [];

export const routes: Routes = [...adminRoutes];
