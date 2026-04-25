import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'usuarios',
  },
  {
    path: 'usuarios',
    loadChildren: () => import('./users/users-module').then((module) => module.UsersModule),
  },
  {
    path: 'repositorios',
    loadChildren: () =>
      import('./repositories/repositories-module').then((module) => module.RepositoriesModule),
  },
  {
    path: '**',
    redirectTo: 'usuarios',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
