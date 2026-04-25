import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UsersFacade } from '../../facades/users.facade';
import { Usuario } from '../../models/usuario';

@Component({
  selector: 'app-users-page',
  standalone: false,
  templateUrl: './users-page.html',
  styleUrl: './users-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersPage {
  private readonly facade = inject(UsersFacade);
  readonly vm$ = this.facade.vm$;

  onSelectUser(user: Usuario): void {
    this.facade.selectUser(user.id);
  }

  closeDetail(): void {
    this.facade.closeDetail();
  }

  loadMoreUsers(): void {
    this.facade.loadMoreUsers();
  }
}
