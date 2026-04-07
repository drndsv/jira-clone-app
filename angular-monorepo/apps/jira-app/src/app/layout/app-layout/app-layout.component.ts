import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TuiLink } from '@taiga-ui/core';
import { TuiAppBar } from '@taiga-ui/layout';

import { User } from '../../core/models/user.model';
import { AuthService } from '../../core/services/auth.service';


@Component({
  selector: 'app-layout',
  imports: [
    TuiAppBar,
    RouterLink,
    TuiLink,
    RouterOutlet,
  ],
  templateUrl: './app-layout.component.html',
  styleUrl: './app-layout.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppLayoutComponent {
  private readonly authService = inject(AuthService);

  protected readonly user: User | null =
    this.authService.getAuthenticatedUser();
}
