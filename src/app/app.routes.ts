import { Routes } from '@angular/router';
import { UsersListComponent } from './components/users-list/users-list.component';
import { Component } from '@angular/core';
import { UserDetalisComponent } from './components/user-detalis/user-detalis.component';
import { playGuard } from './guards/play.guard';


export const routes: Routes = [
    {path: 'users', component:UsersListComponent},
    {path:'', redirectTo:'users',pathMatch:'full'},
    {path:'user/:id', component:UserDetalisComponent, canActivate:[playGuard],}
];
