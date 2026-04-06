import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-issue-details',
  imports: [],
  templateUrl: './issue-details.component.html',
  styleUrl: './issue-details.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IssueDetailsComponent {}
