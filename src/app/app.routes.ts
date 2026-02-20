import { Routes } from '@angular/router';
import { Pagina404Component } from './components/not-found/pagina-404/pagina-404';
import { CriarPensamento } from './components/pensamentos/criar-pensamento/criar-pensamento';
import { Rotas } from './enums/rotas.enum';
import { ListarPensamentoComponent } from './components/pensamentos/listar-pensamento/listar-pensamento.component';
import { AtualizarPensamentoComponent } from './components/pensamentos/atualizar-pensamento/atualizar-pensamento.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: `/${Rotas.HOME}`,
    pathMatch: 'full',
  },
  {
    path: Rotas.HOME,
    component: CriarPensamento,
  },
  {
    path: Rotas.PENSAMENTOS,
    component: ListarPensamentoComponent,
  },
  {
    path: Rotas.EDITAR_PENSAMENTO,
    component: AtualizarPensamentoComponent,
  },
  {
    path: '**',
    component: Pagina404Component,
  },
];
