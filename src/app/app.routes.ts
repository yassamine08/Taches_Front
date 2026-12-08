import { Routes } from '@angular/router';
import { ListeTaches } from './taches/liste-taches/liste-taches';
import { DetailTache } from './taches/detail-tache/detail-tache';

export const routes: Routes = [
  { path: '', component: ListeTaches, title: 'Mes tâches' },
  { path: 'detail/:id', component: DetailTache, title: 'Détail de la tâche' },
  { path: '**', redirectTo: '' },
];