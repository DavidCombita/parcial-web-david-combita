import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, catchError, combineLatest, map, Observable, of, shareReplay, startWith } from 'rxjs';
import {
  emptyState,
  errorState,
  loadingState,
  ResourceState,
  ResourceStatus,
  successState,
} from '../../core/models/resource-state';
import { Repositorio } from '../../repositories/models/repositorio';
import { RepositoryService } from '../../repositories/services/repository-service';
import { Usuario } from '../models/usuario';
import { UserService } from '../services/user-service';

interface UsersMetrics {
  totalUsers: number;
  totalAssignedRepositories: number;
  activeCities: number;
  administratorsCount: number;
}

export interface UsersPageVm {
  status: ResourceStatus;
  errorMessage: string;
  visibleUsers: readonly Usuario[];
  selectedUser: Usuario | null;
  selectedRepositories: readonly Repositorio[];
  userLanguagesById: Record<number, string[]>;
  metrics: UsersMetrics;
  hasMoreUsers: boolean;
}

const INITIAL_USERS_VM: UsersPageVm = {
  status: 'loading',
  errorMessage: '',
  visibleUsers: [],
  selectedUser: null,
  selectedRepositories: [],
  userLanguagesById: {},
  metrics: {
    totalUsers: 0,
    totalAssignedRepositories: 0,
    activeCities: 0,
    administratorsCount: 0,
  },
  hasMoreUsers: false,
};

@Injectable({
  providedIn: 'root',
})
export class UsersFacade {
  private readonly pageSize = 6;
  private readonly userService = inject(UserService);
  private readonly repositoryService = inject(RepositoryService);
  private readonly selectedUserIdSubject = new BehaviorSubject<number | null>(null);
  private readonly visibleCountSubject = new BehaviorSubject<number>(this.pageSize);

  private readonly usersState$ = this.userService.getUsers().pipe(
    map((users) => this.toResourceState(users)),
    startWith(loadingState<readonly Usuario[]>()),
    catchError(() =>
      of(errorState<readonly Usuario[]>('No fue posible cargar la informacion de usuarios.')),
    ),
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  private readonly repositories$ = this.repositoryService.getRepositories().pipe(
    startWith([] as Repositorio[]),
    catchError(() => of([] as Repositorio[])),
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  readonly vm$: Observable<UsersPageVm> = combineLatest([
    this.usersState$,
    this.repositories$,
    this.selectedUserIdSubject,
    this.visibleCountSubject,
  ]).pipe(
    map(([usersState, repositories, selectedUserId, visibleCount]) => {
      if (usersState.status === 'loading') {
        return { ...INITIAL_USERS_VM, status: 'loading' as const };
      }

      if (usersState.status === 'error') {
        return {
          ...INITIAL_USERS_VM,
          status: 'error' as const,
          errorMessage: usersState.message,
        };
      }

      if (usersState.status === 'empty') {
        return { ...INITIAL_USERS_VM, status: 'empty' as const };
      }

      const users = usersState.data;
      const visibleUsers = users.slice(0, visibleCount);
      const selectedUser = selectedUserId === null
        ? null
        : users.find((user) => user.id === selectedUserId) ?? null;
      const selectedRepositories = selectedUser
        ? repositories
            .filter((repository) => selectedUser.repoIds.includes(repository.id))
            .sort((left, right) => right.stars - left.stars)
        : [];

      return {
        status: 'success' as const,
        errorMessage: '',
        visibleUsers,
        selectedUser,
        selectedRepositories,
        userLanguagesById: this.buildLanguageMap(users, repositories),
        metrics: {
          totalUsers: users.length,
          totalAssignedRepositories: users.reduce(
            (total, user) => total + user.repositoryCount,
            0,
          ),
          activeCities: new Set(users.map((user) => user.location)).size,
          administratorsCount: users.filter((user) => user.role === 'admin').length,
        },
        hasMoreUsers: users.length > visibleCount,
      };
    }),
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  selectUser(userId: number): void {
    this.selectedUserIdSubject.next(userId);
  }

  closeDetail(): void {
    this.selectedUserIdSubject.next(null);
  }

  loadMoreUsers(): void {
    this.visibleCountSubject.next(this.visibleCountSubject.value + this.pageSize);
  }

  private toResourceState(users: readonly Usuario[]): ResourceState<readonly Usuario[]> {
    return users.length ? successState(users) : emptyState();
  }

  private buildLanguageMap(
    users: readonly Usuario[],
    repositories: readonly Repositorio[],
  ): Record<number, string[]> {
    const repositoryById = repositories.reduce<Record<number, Repositorio>>((accumulator, repository) => {
      accumulator[repository.id] = repository;
      return accumulator;
    }, {});

    return users.reduce<Record<number, string[]>>((accumulator, user) => {
      const languages = user.repoIds
        .map((repositoryId) => repositoryById[repositoryId]?.language)
        .filter((language): language is string => Boolean(language));

      accumulator[user.id] = [...new Set(languages)].slice(0, 3);
      return accumulator;
    }, {});
  }
}
