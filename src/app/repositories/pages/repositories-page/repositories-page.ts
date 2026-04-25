import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  OnInit,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Usuario } from '../../../users/models/usuario';
import { UserService } from '../../../users/services/user-service';
import { Repositorio } from '../../models/repositorio';
import { RepositoryService } from '../../services/repository-service';

@Component({
  selector: 'app-repositories-page',
  standalone: false,
  templateUrl: './repositories-page.html',
  styleUrl: './repositories-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RepositoriesPage implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly repositoryService = inject(RepositoryService);
  private readonly userService = inject(UserService);

  repositories: Repositorio[] = [];
  ownersById: Record<number, string> = {};
  isLoading = true;
  errorMessage = '';

  get sortedRepositories(): Repositorio[] {
    return [...this.repositories].sort((left, right) => right.stars - left.stars);
  }

  get totalStars(): number {
    return this.repositories.reduce((total, repository) => total + repository.stars, 0);
  }

  get highlightedRepository(): Repositorio | null {
    return this.sortedRepositories[0] ?? null;
  }

  ngOnInit(): void {
    this.repositoryService
      .getRepositories()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (repositories) => {
          this.repositories = repositories;
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.errorMessage =
            'No fue posible cargar los repositorios. Intenta nuevamente en unos minutos.';
          this.isLoading = false;
          this.cdr.markForCheck();
        },
      });

    this.userService
      .getUsers()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (users) => {
          this.ownersById = users.reduce<Record<number, string>>((accumulator, user) => {
            accumulator[user.id] = user.name;
            return accumulator;
          }, {});
          this.cdr.markForCheck();
        },
        error: () => {
          this.ownersById = {};
          this.cdr.markForCheck();
        },
      });
  }
}
