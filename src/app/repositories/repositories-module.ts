import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RepositoriesRoutingModule } from './repositories-routing-module';
import { RepositoryList } from './components/repository-list/repository-list';
import { RepositoriesPage } from './pages/repositories-page/repositories-page';
import { RepositoryDetailPage } from './pages/repository-detail-page/repository-detail-page';


@NgModule({
  declarations: [
    RepositoryList,
    RepositoriesPage,
    RepositoryDetailPage
  ],
  imports: [
    CommonModule,
    RepositoriesRoutingModule
  ]
})
export class RepositoriesModule { }
