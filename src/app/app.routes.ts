  import { Routes } from '@angular/router';
  import { HomeComponent } from './home/home';
  import { ProfileComponent } from './profile/profile';
  import { TasksComponent } from './tasks/tasks';

  export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent },
    { path: 'profile', component: ProfileComponent },
    { path: 'tasks', component: TasksComponent },
  ];
  