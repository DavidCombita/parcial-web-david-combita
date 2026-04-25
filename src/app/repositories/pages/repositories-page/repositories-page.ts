import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RepositoriesFacade } from '../../facades/repositories.facade';

@Component({
  selector: 'app-repositories-page',
  standalone: false,
  templateUrl: './repositories-page.html',
  styleUrl: './repositories-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RepositoriesPage {
  private readonly facade = inject(RepositoriesFacade);
  readonly vm$ = this.facade.listVm$;
}
