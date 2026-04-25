import { inject, Injectable } from '@angular/core';
import { catchError, combineLatest, map, Observable, of, shareReplay, startWith } from 'rxjs';
import {
  emptyState,
  errorState,
  loadingState,
  ResourceState,
  ResourceStatus,
  successState,
} from '../../core/models/resource-state';
import { Usuario } from '../../users/models/usuario';
import { UserService } from '../../users/services/user-service';
import { Repositorio } from '../models/repositorio';
import { RepositoryService } from '../services/repository-service';

export interface RepositoriesPageVm {
  status: ResourceStatus;
  errorMessage: string;
  repositories: readonly Repositorio[];
  ownersById: Record<number, string>;
  totalStars: number;
  highlightedRepository: Repositorio | null;
}

export interface RepositoryDetailVm {
  status: ResourceStatus;
  errorMessage: string;
  repository: Repositorio | null;
  owner: Usuario | null;
  siblingRepositories: readonly Repositorio[];
}

const INITIAL_REPOSITORIES_VM: RepositoriesPageVm = {
  status: 'loading',
  errorMessage: '',
  repositories: [],
  ownersById: {},
  totalStars: 0,
  highlightedRepository: null,
};

const INITIAL_REPOSITORY_DETAIL_VM: RepositoryDetailVm = {
  status: 'loading',
  errorMessage: '',
  repository: null,
  owner: null,
  siblingRepositories: [],
};

@Injectable({
  providedIn: 'root',
})
export class RepositoriesFacade {
  private readonly repositoryService = inject(RepositoryService);
  private readonly userService = inject(UserService);

  private readonly repositoriesState$ = this.repositoryService.getRepositories().pipe(
    map((repositories) => this.toResourceState(repositories)),
    startWith(loadingState<readonly Repositorio[]>()),
    catchError(() =>
      of(
        errorState<readonly Repositorio[]>(
          'No fue posible cargar los repositorios. Intenta nuevamente en unos minutos.',
        ),
      ),
    ),
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  private readonly users$ = this.userService.getUsers().pipe(
    startWith([] as Usuario[]),
    catchError(() => of([] as Usuario[])),
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  readonly listVm$: Observable<RepositoriesPageVm> = combineLatest([
    this.repositoriesState$,
    this.users$,
  ]).pipe(
    map(([repositoriesState, users]) => {
      if (repositoriesState.status === 'loading') {
        return { ...INITIAL_REPOSITORIES_VM, status: 'loading' as const };
      }

      if (repositoriesState.status === 'error') {
        return {
          ...INITIAL_REPOSITORIES_VM,
          status: 'error' as const,
          errorMessage: repositoriesState.message,
        };
      }

      if (repositoriesState.status === 'empty') {
        return { ...INITIAL_REPOSITORIES_VM, status: 'empty' as const };
      }

      const repositories = [...repositoriesState.data].sort((left, right) => right.stars - left.stars);
      const ownersById = users.reduce<Record<number, string>>((accumulator, user) => {
        accumulator[user.id] = user.name;
        return accumulator;
      }, {});

      return {
        status: 'success' as const,
        errorMessage: '',
        repositories,
        ownersById,
        totalStars: repositories.reduce((total, repository) => total + repository.stars, 0),
        highlightedRepository: repositories[0] ?? null,
      };
    }),
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  detailVm$(repositoryId$: Observable<number>): Observable<RepositoryDetailVm> {
    return combineLatest([repositoryId$, this.repositoriesState$, this.users$]).pipe(
      map(([repositoryId, repositoriesState, users]) => {
        if (repositoriesState.status === 'loading') {
          return { ...INITIAL_REPOSITORY_DETAIL_VM, status: 'loading' as const };
        }

        if (repositoriesState.status === 'error') {
          return {
            ...INITIAL_REPOSITORY_DETAIL_VM,
            status: 'error' as const,
            errorMessage: repositoriesState.message,
          };
        }

        if (repositoriesState.status === 'empty') {
          return {
            ...INITIAL_REPOSITORY_DETAIL_VM,
            status: 'empty' as const,
            errorMessage: 'No encontramos el repositorio solicitado.',
          };
        }

        if (Number.isNaN(repositoryId)) {
          return {
            ...INITIAL_REPOSITORY_DETAIL_VM,
            status: 'error' as const,
            errorMessage: 'No encontramos el repositorio solicitado.',
          };
        }

        const repository = repositoriesState.data.find((item) => item.id === repositoryId);

        if (!repository) {
          return {
            ...INITIAL_REPOSITORY_DETAIL_VM,
            status: 'error' as const,
            errorMessage: 'No encontramos el repositorio solicitado.',
          };
        }

        return {
          status: 'success' as const,
          errorMessage: '',
          repository,
          owner: users.find((user) => user.id === repository.ownerId) ?? null,
          siblingRepositories: repositoriesState.data
            .filter((item) => item.ownerId === repository.ownerId && item.id !== repository.id)
            .sort((left, right) => right.stars - left.stars),
        };
      }),
      startWith(INITIAL_REPOSITORY_DETAIL_VM),
      shareReplay({ bufferSize: 1, refCount: true }),
    );
  }

  private toResourceState(
    repositories: readonly Repositorio[],
  ): ResourceState<readonly Repositorio[]> {
    return repositories.length ? successState(repositories) : emptyState();
  }
}
