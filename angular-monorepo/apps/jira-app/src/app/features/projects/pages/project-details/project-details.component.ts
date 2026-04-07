import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TuiButton, TuiLink } from '@taiga-ui/core';
import { map, Observable, switchMap } from 'rxjs';

import { Project } from '../../../../core/models/project.model';
import { DataService } from '../../../../core/services/data.service';

@Component({
  selector: 'app-project-details',
  imports: [AsyncPipe, TuiLink, RouterLink, TuiButton],
  templateUrl: './project-details.component.html',
  styleUrl: './project-details.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetailsComponent {
  private readonly activatedRoute = inject(ActivatedRoute);

  private readonly dataService = inject(DataService);

  protected readonly project$: Observable<Project | null> =
    this.activatedRoute.paramMap.pipe(
      map((params) => params.get('id')),
      switchMap((projectId) =>
        this.dataService
          .loadProjects$()
          .pipe(
            map(
              (projects) =>
                projects.find((project) => project.id === projectId) ?? null,
            ),
          ),
      ),
    );
}
