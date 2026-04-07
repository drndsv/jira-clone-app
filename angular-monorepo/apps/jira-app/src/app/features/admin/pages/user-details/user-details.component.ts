import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TuiLink } from '@taiga-ui/core';
import { map, Observable, switchMap } from 'rxjs';

import { User } from '../../../../core/models/user.model';
import { DataService } from '../../../../core/services/data.service';

@Component({
  selector: 'app-user-details',
  imports: [AsyncPipe, RouterLink, TuiLink],
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserDetailsComponent {
  private readonly activatedRoute = inject(ActivatedRoute);

  private readonly dataService = inject(DataService);

  protected readonly user$: Observable<User | null> =
    this.activatedRoute.paramMap.pipe(
      map((params) => params.get('id')),
      switchMap((userId) =>
        this.dataService
          .loadUsers$()
          .pipe(
            map((users) => users.find((user) => user.id === userId) ?? null),
          ),
      ),
    );
}
