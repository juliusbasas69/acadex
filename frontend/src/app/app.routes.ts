import { Routes } from '@angular/router';
import { AdminLayout } from './layouts/admin/admin-layout/admin-layout';
import { AdminGuard } from './auth/guards/auth.guard';

const loginRoutes: Routes = [
  {
    path: 'login',
    loadComponent: () => {
      return import('./auth/pages/login/login').then((page) => page.Login);
    },
  },
];

const studentsRoutes: Routes = [
  {
    path: 'students',
    loadComponent: () => {
      return import('./users/pages/students/student-list/student-list').then(
        (page) => page.StudentList,
      );
    },
  },
  {
    path: 'students/create',
    loadComponent: () => {
      return import('./users/pages/students/student-create/student-create').then(
        (page) => page.StudentCreate,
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
  {
    path: 'professors/create',
    loadComponent: () => {
      return import('./users/pages/professors/professor-create/professor-create').then(
        (page) => page.ProfessorCreate,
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
  {
    path: 'roles/create',
    loadComponent: () => {
      return import('./roles/pages/roles/role-create/role-create').then((page) => page.RoleCreate);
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
  {
    path: 'permissions/create',
    loadComponent: () => {
      return import('./roles/pages/permissions/permission-create/permission-create').then(
        (page) => page.PermissionCreate,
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

const sectionsRoutes = [
  {
    path: 'sections',
    loadComponent: () => {
      return import('./sections/pages/section-list/section-list').then((page) => page.SectionList);
    },
  },
];

const subjectsRoutes = [
  {
    path: 'subjects',
    loadComponent: () => {
      return import('./subjects/pages/subject-list/subject-list').then((page) => page.SubjectList);
    },
  },
];

const coursesRoutes = [
  {
    path: 'courses',
    loadComponent: () => {
      return import('./courses/pages/course-list/course-list').then((page) => page.CourseList);
    },
  },
  {
    path: 'courses/create',
    loadComponent: () => {
      return import('./courses/pages/course-create/course-create').then(
        (page) => page.CourseCreate,
      );
    },
  },
];

const departmentsRoutes = [
  {
    path: 'departments',
    loadComponent: () => {
      return import('./departments/pages/department-list/department-list').then(
        (page) => page.DepartmentList,
      );
    },
  },
  {
    path: 'departments/create',
    loadComponent: () => {
      return import('./departments/pages/department-create/department-create').then(
        (page) => page.DepartmentCreate,
      );
    },
  },
];

const adminRoutes: Routes = [
  {
    path: 'admin',
    canActivate: [AdminGuard],
    component: AdminLayout,
    children: [
      ...studentsRoutes,
      ...professorsRoutes,
      ...rolesRoutes,
      ...permissionsRoutes,
      ...adminSettingsRoutes,
      ...logsRoutes,
      ...compilerRoutes,
      ...sectionsRoutes,
      ...subjectsRoutes,
      ...coursesRoutes,
      ...departmentsRoutes,
      {
        path: 'dashboard',
        loadComponent: () => {
          return import('./dashboards/admin/pages/dashboard/dashboard').then(
            (page) => page.Dashboard,
          );
        },
      },
    ],
  },
];

const userRoutes: Routes = [];

export const routes: Routes = [...loginRoutes, ...adminRoutes];
