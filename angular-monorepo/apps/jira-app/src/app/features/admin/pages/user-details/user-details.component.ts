import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-user-details',
  imports: [],
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserDetailsComponent {}
