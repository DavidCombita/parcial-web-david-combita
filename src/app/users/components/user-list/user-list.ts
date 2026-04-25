import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { Usuario } from '../../models/usuario';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserList {
  @Input({ required: true }) users: readonly Usuario[] = [];
  @Input() languagesByUserId: Record<number, string[]> = {};
  @Output() readonly userSelected = new EventEmitter<Usuario>();

  trackByUserId(_: number, user: Usuario): number {
    return user.id;
  }

  badgeLabel(user: Usuario): string {
    return user.repositoryCount > 0 ? `${user.repositoryCount} REPOS` : user.roleLabel.toUpperCase();
  }

  languages(user: Usuario): string[] {
    return this.languagesByUserId[user.id] ?? [];
  }

  summary(user: Usuario): string {
    const summaries: Record<string, string> = {
      admin: `Administra flujos y repositorios para equipos distribuidos desde ${user.location}.`,
      designer: `Disenia experiencias y componentes accesibles con foco en calidad visual y detalle.`,
      developer: `Construye soluciones tecnicas y mantiene repositorios activos para equipos modernos.`,
    };

    return summaries[user.role] ?? `Perfil GitHub activo con base en ${user.location}.`;
  }

  selectUser(user: Usuario): void {
    this.userSelected.emit(user);
  }
}
