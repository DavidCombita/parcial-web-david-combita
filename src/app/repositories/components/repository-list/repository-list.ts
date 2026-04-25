import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { getLanguageTone } from '../../../shared/utils/language-tone.util';
import { formatRelativeDate } from '../../../shared/utils/relative-date.util';
import { calculateRepositoryForks } from '../../../shared/utils/repository-metrics.util';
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
    return calculateRepositoryForks(repository.stars);
  }

  updatedLabel(repository: Repositorio): string {
    return formatRelativeDate(repository.createdAt);
  }

  languageTone(language: string): string {
    return getLanguageTone(language);
  }
}
