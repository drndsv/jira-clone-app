import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TuiButton, TuiLink } from '@taiga-ui/core';
import { Observable } from 'rxjs';

import { Project } from '../../../../core/models/project.model';
import { DataService } from '../../../../core/services/data.service';

@Component({
  selector: 'app-projects-list',
  imports: [AsyncPipe, TuiLink, RouterLink, TuiButton],
  templateUrl: './projects-list.component.html',
  styleUrl: './projects-list.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsListComponent {
  private readonly dataService = inject(DataService);

  protected readonly projects$: Observable<readonly Project[]> =
    this.dataService.loadProjects$();

  protected trackByProjectId(project: Project): string {
    return project.id;
  }
}
