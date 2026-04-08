import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { ISSUES_MOCK } from '../mocks/issues.mock';
import { PROJECTS_MOCK } from '../mocks/projects.mock';
import { USERS_MOCK } from '../mocks/users.mock';
import { Issue } from '../models/issue.model';
import { Project } from '../models/project.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  loadProjects$(): Observable<readonly Project[]> {
    return of(PROJECTS_MOCK);
  }

  loadIssues$(): Observable<readonly Issue[]> {
    return of(ISSUES_MOCK);
  }

  loadUsers$(): Observable<readonly User[]> {
    return of(USERS_MOCK);
  }
}
