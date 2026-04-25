import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RepositoriesPage } from './pages/repositories-page/repositories-page';
import { RepositoryDetailPage } from './pages/repository-detail-page/repository-detail-page';

const routes: Routes = [
  {
    path: '',
    component: RepositoriesPage,
  },
  {
    path: ':id',
    component: RepositoryDetailPage,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RepositoriesRoutingModule { }
