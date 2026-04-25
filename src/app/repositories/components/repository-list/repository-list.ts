import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Repositorio } from '../../models/repositorio';

@Component({
  selector: 'app-repository-list',
  standalone: false,
  templateUrl: './repository-list.html',
  styleUrl: './repository-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RepositoryList {
  @Input({ required: true }) repositories: readonly Repositorio[] = [];
  @Input() ownersById: Record<number, string> = {};

  trackByRepositoryId(_: number, repository: Repositorio): number {
    return repository.id;
  }

  ownerName(ownerId: number): string {
    return this.ownersById[ownerId] ?? 'Owner no disponible';
  }

  forksCount(repository: Repositorio): number {
    return Math.max(4, Math.round(repository.stars * 0.28));
  }

  updatedLabel(repository: Repositorio): string {
    const today = new Date();
    const diff = Math.max(
      1,
      Math.floor((today.getTime() - repository.createdAt.getTime()) / (1000 * 60 * 60 * 24)),
    );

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
}
