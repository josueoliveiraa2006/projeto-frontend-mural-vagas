import { Routes } from '@angular/router';
import { MuralVagasComponent } from './mural-vagas/mural-vagas';
import { PainelVagas } from './painel-vagas/painel-vagas';
import { Menu } from './menu/menu';

export const routes: Routes = [
  { path: '', redirectTo: 'mural', pathMatch: 'full' },
  { path: 'mural', component: MuralVagasComponent },
  { path: 'painel', component: PainelVagas },
];
