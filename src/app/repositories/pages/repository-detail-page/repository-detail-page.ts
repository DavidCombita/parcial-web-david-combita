import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { getLanguageTone } from '../../../shared/utils/language-tone.util';
import { formatRelativeDate } from '../../../shared/utils/relative-date.util';
import { calculateRepositoryForks } from '../../../shared/utils/repository-metrics.util';
import { RepositoriesFacade } from '../../facades/repositories.facade';
import { Repositorio } from '../../models/repositorio';

@Component({
  selector: 'app-repository-detail-page',
  standalone: false,
  templateUrl: './repository-detail-page.html',
  styleUrl: './repository-detail-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RepositoryDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly facade = inject(RepositoriesFacade);
  readonly vm$ = this.facade.detailVm$(
    this.route.paramMap.pipe(map((params) => Number(params.get('id')))),
  );

  trackByRepositoryId(_: number, repository: Repositorio): number {
    return repository.id;
  }

  forksCount(repository: Repositorio): number {
    return calculateRepositoryForks(repository.stars);
  }

  updatedLabel(date: Date): string {
    return formatRelativeDate(date);
  }

  languageTone(language: string): string {
    return getLanguageTone(language);
  }
}
