import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = 'GitExplorer';
  protected readonly currentYear = new Date().getFullYear();
  protected readonly navItems = [
    {
      label: 'Usuarios',
      route: '/usuarios',
      exact: true,
    },
    {
      label: 'Repositorios',
      route: '/repositorios',
      exact: false,
    },
  ];
}
