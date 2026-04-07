import { Route } from '@angular/router';

import { adminGuard } from '../../core/guards/admin.guard';

export const ADMIN_ROUTES: Route[] = [
  {
    path: 'users',
    canActivate: [adminGuard],
    children: [
      {
        path: '',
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
