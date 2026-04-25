import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { combineLatest, map } from 'rxjs';
import { Usuario } from '../../../users/models/usuario';
import { UserService } from '../../../users/services/user-service';
import { Repositorio } from '../../models/repositorio';
import { RepositoryService } from '../../services/repository-service';

@Component({
  selector: 'app-repository-detail-page',
  standalone: false,
  templateUrl: './repository-detail-page.html',
  styleUrl: './repository-detail-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RepositoryDetailPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly repositoryService = inject(RepositoryService);
  private readonly userService = inject(UserService);

  repository: Repositorio | null = null;
  owner: Usuario | null = null;
  siblingRepositories: Repositorio[] = [];
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    combineLatest([
      this.route.paramMap,
      this.repositoryService.getRepositories(),
      this.userService.getUsers(),
    ])
      .pipe(
        map(([params, repositories, users]) => ({
          repositoryId: Number(params.get('id')),
          repositories,
          users,
        })),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(({ repositoryId, repositories, users }) => {
        if (Number.isNaN(repositoryId)) {
          this.handleMissingRepository();
          return;
        }

        const repository = repositories.find((item) => item.id === repositoryId);

        if (!repository) {
          this.handleMissingRepository();
          return;
        }

        this.repository = repository;
        this.owner = users.find((user) => user.id === repository.ownerId) ?? null;
        this.siblingRepositories = repositories
          .filter((item) => item.ownerId === repository.ownerId && item.id !== repository.id)
          .sort((left, right) => right.stars - left.stars);
        this.errorMessage = '';
        this.isLoading = false;
      });
  }

  trackByRepositoryId(_: number, repository: Repositorio): number {
    return repository.id;
  }

  forksCount(repository: Repositorio): number {
    return Math.max(4, Math.round(repository.stars * 0.28));
  }

  updatedLabel(date: Date): string {
    const today = new Date();
    const diff = Math.max(1, Math.floor((today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)));

    if (diff === 1) {
      return 'Updated 1 day ago';
    }

    if (diff < 30) {
      return `Updated ${diff} days ago`;
    }

    const months = Math.max(1, Math.floor(diff / 30));
    return `Updated ${months} month${months > 1 ? 's' : ''} ago`;
  }

  languageTone(language: string): string {
    const toneByLanguage: Record<string, string> = {
      TypeScript: '#2563eb',
      JavaScript: '#f59e0b',
      Python: '#16a34a',
      Go: '#0891b2',
      Rust: '#ea580c',
      Java: '#0f766e',
      Kotlin: '#7c3aed',
      Swift: '#ec4899',
      HTML: '#dc2626',
      CSS: '#2563eb',
      YAML: '#64748b',
      Shell: '#475569',
      Ruby: '#be123c',
      'C++': '#1d4ed8',
      'C#': '#9333ea',
    };

    return toneByLanguage[language] ?? '#475569';
  }

  private handleMissingRepository(): void {
    this.repository = null;
    this.owner = null;
    this.siblingRepositories = [];
    this.errorMessage = 'No encontramos el repositorio solicitado.';
    this.isLoading = false;
  }
}
