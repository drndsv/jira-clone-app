import { Route } from '@angular/router';

import { LoginComponent } from './features/auth/pages/login/login.component';
import { IssueDetailsComponent } from './features/issues/pages/issue-details/issue-details.component';
import { ProjectDetailsComponent } from './features/projects/pages/project-details/project-details.component';
import { ProjectIssuesComponent } from './features/projects/pages/project-issues/project-issues.component';
import { ProjectsListComponent } from './features/projects/pages/projects-list/projects-list.component';
import { AppLayoutComponent } from './layout/app-layout/app-layout.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

export const appRoutes: Route[] = [
  {
    path: '',
    component: AppLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'projects',
      },
      {
        path: 'projects',
        children: [
          {
            path: '',
            component: ProjectsListComponent,
          },
          {
            path: ':id',
            children: [
              {
                path: '',
                component: ProjectDetailsComponent,
              },
              {
                path: 'issues',
                component: ProjectIssuesComponent,
              },
            ],
          },
        ],
      },
      {
        path: 'browse/:issueKey',
        component: IssueDetailsComponent,
      },
      {
        path: 'admin',
        loadChildren: () =>
          import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
      },
    ],
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: '**',
    component: NotFoundComponent,
  },
];
