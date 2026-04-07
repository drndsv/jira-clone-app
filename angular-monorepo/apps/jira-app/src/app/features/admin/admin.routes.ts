import { Route } from '@angular/router';

import { adminGuard } from '../../core/guards/admin.guard';

export const ADMIN_ROUTES: Route[] = [
  {
    path: '',
    canActivate: [adminGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'users',
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./pages/users-list/users-list.component').then(
            (m) => m.UsersListComponent,
          ),
      },
      {
        path: ':id',
        loadComponent: () =>
          import('./pages/user-details/user-details.component').then(
            (m) => m.UserDetailsComponent,
          ),
      },
    ],
  },
];
