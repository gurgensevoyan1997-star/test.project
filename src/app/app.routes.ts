import { Routes } from '@angular/router';
import { UsersComponent } from './users/users.component';
import { PlayComponent } from './play/play.component';
import { playGuard } from './guards/play.guard';
import { playDestroyGuard } from './guards/play-destroy.guard';

export const routes: Routes = [
    { path: 'users', component: UsersComponent },
    {   path: 'play', 
        component: PlayComponent, 
        canActivate: [playGuard], 
        canDeactivate: [playDestroyGuard]
    },
    { path: '', redirectTo: 'users', pathMatch: 'full' }
];
