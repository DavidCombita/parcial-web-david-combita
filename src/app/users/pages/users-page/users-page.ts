import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  OnInit,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Repositorio } from '../../../repositories/models/repositorio';
import { RepositoryService } from '../../../repositories/services/repository-service';
import { Usuario } from '../../models/usuario';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-users-page',
  standalone: false,
  templateUrl: './users-page.html',
  styleUrl: './users-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersPage implements OnInit {
  private readonly pageSize = 6;
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly userService = inject(UserService);
  private readonly repositoryService = inject(RepositoryService);

  users: Usuario[] = [];
  repositories: Repositorio[] = [];
  userLanguagesById: Record<number, string[]> = {};
  selectedUser: Usuario | null = null;
  isLoading = true;
  errorMessage = '';
  visibleCount = this.pageSize;

  get selectedRepositories(): Repositorio[] {
    if (!this.selectedUser) {
      return [];
    }

    const assignedIds = new Set(this.selectedUser.repoIds);

    return this.repositories
      .filter((repository) => assignedIds.has(repository.id))
      .sort((left, right) => right.stars - left.stars);
  }

  get visibleUsers(): Usuario[] {
    return this.users.slice(0, this.visibleCount);
  }

  get hasMoreUsers(): boolean {
    return this.users.length > this.visibleCount;
  }

  get totalAssignedRepositories(): number {
    return this.users.reduce((total, user) => total + user.repositoryCount, 0);
  }

  get administratorsCount(): number {
    return this.users.filter((user) => user.role === 'admin').length;
  }

  get activeCities(): number {
    return new Set(this.users.map((user) => user.location)).size;
  }

  ngOnInit(): void {
    this.userService
      .getUsers()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (users) => {
          this.users = users;
          this.isLoading = false;
          this.userLanguagesById = this.buildLanguageMap(this.users, this.repositories);
          this.cdr.markForCheck();
        },
        error: () => {
          this.errorMessage =
            'No fue posible cargar la informacion de usuarios. Intenta nuevamente.';
          this.isLoading = false;
          this.cdr.markForCheck();
        },
      });

    this.repositoryService
      .getRepositories()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (repositories) => {
          this.repositories = repositories;
          this.userLanguagesById = this.buildLanguageMap(this.users, repositories);
          this.cdr.markForCheck();
        },
        error: () => {
          this.repositories = [];
          this.userLanguagesById = this.buildLanguageMap(this.users, []);
          this.cdr.markForCheck();
        },
      });
  }

  onSelectUser(user: Usuario): void {
    this.selectedUser = user;
    this.cdr.markForCheck();
  }

  closeDetail(): void {
    this.selectedUser = null;
    this.cdr.markForCheck();
  }

  loadMoreUsers(): void {
    this.visibleCount += this.pageSize;
    this.cdr.markForCheck();
  }

  private buildLanguageMap(
    users: readonly Usuario[],
    repositories: readonly Repositorio[],
  ): Record<number, string[]> {
    const repositoryById = repositories.reduce<Record<number, Repositorio>>((accumulator, repo) => {
      accumulator[repo.id] = repo;
      return accumulator;
    }, {});

    return users.reduce<Record<number, string[]>>((accumulator, user) => {
      const languages = user.repoIds
        .map((repoId) => repositoryById[repoId]?.language)
        .filter((language): language is string => Boolean(language));

      accumulator[user.id] = [...new Set(languages)].slice(0, 3);
      return accumulator;
    }, {});
  }
}
