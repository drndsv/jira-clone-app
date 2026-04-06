import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TuiLink } from '@taiga-ui/core';
import { map, Observable, switchMap } from 'rxjs';

import { IssueViewModel } from '../../../../core/models/issue-view.model';
import { Issue } from '../../../../core/models/issue.model';
import { DataService } from '../../../../core/services/data.service';


@Component({
  selector: 'app-issue-details',
  imports: [TuiLink, RouterLink, AsyncPipe],
  templateUrl: './issue-details.component.html',
  styleUrl: './issue-details.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IssueDetailsComponent {
  private readonly activatedRoute = inject(ActivatedRoute);

  private readonly dataService = inject(DataService);

  protected readonly issueVm$: Observable<IssueViewModel | undefined> =
    this.activatedRoute.paramMap.pipe(
      map((params) => params.get('issueKey')),
      switchMap((issueKey) =>
        this.dataService
          .loadIssues$()
          .pipe(map((issues) => this.findIssueByKey(issueKey, issues))),
      ),
    );

  protected getProjectLink(issue: Issue): string[] {
    return ['/projects', issue.projectId];
  }

  protected getProjectIssuesLink(issue: Issue): string[] {
    return ['/projects', issue.projectId, 'issues'];
  }

  private findIssueByKey(
    issueKey: string | null,
    issues: readonly Issue[],
  ): IssueViewModel | undefined {
    if (!issueKey) {
      return undefined;
    }

    const [projectId, issueId] = issueKey.split('-');

    if (!projectId || !issueId) {
      return undefined;
    }

    const issue = issues.find(
      (currentIssue) =>
        currentIssue.projectId === projectId && currentIssue.id === issueId,
    );

    if (!issue) {
      return undefined;
    }

    return {
      issue,
      issueKey,
    };
  }
}
