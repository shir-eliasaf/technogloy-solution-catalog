import { Routes } from '@angular/router';
import { SolutionsListComponent } from './components/solutions-list/solutions.-list.component';

export const routes: Routes = [
  { path: '', redirectTo: '/solutions', pathMatch: 'full' },
  { path: 'solutions', component: SolutionsListComponent },
];
