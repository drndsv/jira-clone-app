import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TuiButton, TuiLink } from '@taiga-ui/core';
import { map, Observable, switchMap } from 'rxjs';

import { Issue } from '../../../../core/models/issue.model';
import { DataService } from '../../../../core/services/data.service';

@Component({
  selector: 'app-project-issues',
  imports: [TuiLink, RouterLink, AsyncPipe, TuiButton],
  templateUrl: './project-issues.component.html',
  styleUrl: './project-issues.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectIssuesComponent {
  private readonly activatedRoute = inject(ActivatedRoute);

  private readonly dataService = inject(DataService);

  protected readonly projectId$: Observable<string | null> =
    this.activatedRoute.paramMap.pipe(map((params) => params.get('id')));

  protected readonly issues$: Observable<readonly Issue[]> =
    this.activatedRoute.paramMap.pipe(
      map((params) => params.get('id')),
      switchMap((projectId) =>
        this.dataService
          .loadIssues$()
          .pipe(
            map((issues) =>
              issues.filter((issue) => issue.projectId === projectId),
            ),
          ),
      ),
    );

  protected getIssueKey(issue: Issue): string {
    return `${issue.projectId}-${issue.id}`;
  }

  protected trackByIssueKey(_: number, issue: Issue): string {
    return this.getIssueKey(issue);
  }
}
