import { Injectable } from '@angular/core';

import { USERS_MOCK } from '../mocks/users.mock';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly authenticatedUser: User | null = USERS_MOCK[0];

  getAuthenticatedUser(): User | null {
    return this.authenticatedUser;
  }
}
