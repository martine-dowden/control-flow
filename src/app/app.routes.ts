import { Routes } from '@angular/router';
import { ForLoop } from './for-loop/for-loop';
import { PageNotFound } from './page-not-found/page-not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'for-loop', pathMatch: 'full'  },
  { path: 'for-loop', component: ForLoop },
  { path: '**', component: PageNotFound },
];
