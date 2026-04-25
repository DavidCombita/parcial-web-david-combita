import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { getLanguageTone } from '../../../shared/utils/language-tone.util';
import { formatRelativeDate } from '../../../shared/utils/relative-date.util';
import { calculateRepositoryForks } from '../../../shared/utils/repository-metrics.util';
import { Repositorio } from '../../../repositories/models/repositorio';
import { Usuario } from '../../models/usuario';

@Component({
  selector: 'app-user-detail',
  standalone: false,
  templateUrl: './user-detail.html',
  styleUrl: './user-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserDetail {
  @Input() user: Usuario | null = null;
  @Input() repositories: readonly Repositorio[] = [];

  trackByRepositoryId(_: number, repository: Repositorio): number {
    return repository.id;
  }

  get followersCount(): number {
    if (!this.user) {
      return 0;
    }

    return 320 + this.user.id * 37 + this.repositories.length * 18;
  }

  get followingCount(): number {
    if (!this.user) {
      return 0;
    }

    return 120 + this.user.id * 11;
  }

  get publicRepositoriesCount(): number {
    return this.repositories.length;
  }

  get profileSummary(): string {
    if (!this.user) {
      return '';
    }

    const roleCopy: Record<string, string> = {
      admin: 'Operational lead for repository governance and delivery.',
      designer: 'Creative specialist for UI systems, accessibility and interface polish.',
      developer: 'Technical contributor building scalable features and maintainable code.',
    };

    return roleCopy[this.user.role] ?? 'Active GitHub profile with consistent project delivery.';
  }

  get profileUrl(): string {
    return this.user ? `https://github.com/${this.user.username}` : '#';
  }

  get organizationBadges(): string[] {
    if (!this.user) {
      return [];
    }

    const badges = [
      this.user.username.slice(0, 1).toUpperCase(),
      this.user.role.slice(0, 1).toUpperCase(),
      this.user.location.slice(0, 1).toUpperCase(),
    ];

    return [...new Set(badges)];
  }

  get activityFeed(): { detail: string; time: string; tone: string }[] {
    const tones = ['is-blue', 'is-green', 'is-slate'];

    return [...this.repositories]
      .sort((left, right) => right.createdAt.getTime() - left.createdAt.getTime())
      .slice(0, 3)
      .map((repository, index) => ({
        detail: `Updated ${repository.name}`,
        time: formatRelativeDate(repository.createdAt),
        tone: tones[index % tones.length],
      }));
  }

  forksCount(repository: Repositorio): number {
    return calculateRepositoryForks(repository.stars, { minimum: 8, ratio: 0.3 });
  }

  updatedLabel(repository: Repositorio): string {
    return formatRelativeDate(repository.createdAt);
  }

  languageTone(language: string): string {
    return getLanguageTone(language);
  }
}
