import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsersRoutingModule } from './users-routing-module';
import { UsersPage } from './pages/users-page/users-page';
import { UserList } from './components/user-list/user-list';
import { UserDetail } from './components/user-detail/user-detail';


@NgModule({
  declarations: [
    UsersPage,
    UserList,
    UserDetail
  ],
  imports: [
    CommonModule,
    UsersRoutingModule
  ]
})
export class UsersModule { }
