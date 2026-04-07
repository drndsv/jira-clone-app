import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TuiLink } from '@taiga-ui/core';
import { Observable } from 'rxjs';

import { User } from '../../../../core/models/user.model';
import { DataService } from '../../../../core/services/data.service';


@Component({
  selector: 'app-users-list',
  imports: [AsyncPipe, TuiLink, RouterLink],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersListComponent {
  private readonly dataService = inject(DataService);

  protected readonly users$: Observable<readonly User[]> =
    this.dataService.loadUsers$();

  protected trackByUserId(_: number, user: User): string {
    return user.id;
  }
}
