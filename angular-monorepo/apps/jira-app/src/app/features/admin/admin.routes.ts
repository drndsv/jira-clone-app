import { Route } from '@angular/router';

export const ADMIN_ROUTES: Route[] = [
  {
    path: 'users',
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
