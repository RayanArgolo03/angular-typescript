import { NgForOf, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Params, RouterLink } from '@angular/router';
import { AutofocusDirective } from '../../../directives/autofocus.directive';
import { TrincaStringDirective } from '../../../directives/trinca-string.directive';
import { Rotas } from '../../../enums/rotas.enum';
import { IPensamento } from '../../../interfaces/pensamento.interface';
import { PaginacaoService } from '../../../services/paginacao.service';
import { RouterService } from '../../../services/router.service';
import { PensamentoModeloComponent } from '../pensamento-modelo/pensamento-modelo.component';
import { PensamentoService } from './../../../services/pensamento.service';
import { delay } from 'rxjs';

@Component({
  selector: 'app-listar-pensamento',
  imports: [
    NgIf,
    RouterLink,
    NgForOf,
    PensamentoModeloComponent,
    AutofocusDirective,
    FormsModule,
    TrincaStringDirective,
  ],
  providers: [PensamentoService],
  templateUrl: './listar-pensamento.component.html',
  styleUrl: './listar-pensamento.component.scss',
})
export class ListarPensamentoComponent implements OnInit {
  homeRouter = `/${Rotas.HOME}`;
  pensamentos: IPensamento[] = [];

  filtroAutoria: string = '';

  filtroFavoritados: boolean = false;
  favoritados: boolean = false;

  carregando: boolean = true;

  constructor(
    private readonly _pensamentoService: PensamentoService,
    private readonly _paginacaoService: PaginacaoService,
    private readonly routerService: RouterService,
  ) {}

  get paginacaoService() {
    return this._paginacaoService;
  }

  get pensamentoService() {
    return this._pensamentoService;
  }

  get quantidadePensamentos() {
    return this.pensamentos.length;
  }

  ngOnInit(): void {
    this.listarPaginado(this.routerService.queryParams);
  }

  temPensamento() {
    return this.quantidadePensamentos > 0;
  }

  listarPaginado(p: Params) {
    this._pensamentoService
      .countQuantidadePensamentos()
      .subscribe((quantidadePensamentos) => {
        const [paginacao, params] = this.paginacaoService.paginar(
          quantidadePensamentos,
          p,
        );

        this._pensamentoService
          .listarPaginado(paginacao)
          .pipe(delay(250))
          .subscribe({
            next: (pensamentos) => {
              this.pensamentos = pensamentos;
              this.carregando = false;
            },
            error: (e) => {
              console.log((e as Error).message);
              this.routerService.navegarPelaUrl(this.homeRouter);
            },
          });

        this.routerService.parametrizarRota(params);
      });
  }

  listarFavoritos() {
    this.favoritados = !this.favoritados;
    this.filtroFavoritados = this.favoritados;

    const nomeFiltro = 'favoritado';
    this.listarPensamentoPorFiltro(nomeFiltro, this.filtroFavoritados);
  }

  listarPensamentoPorFiltro(nomeFiltro: string, filtro: any) {
    this.pensamentoService
      .listarPensamentosPorFiltro(nomeFiltro, filtro)
      .subscribe((pensamentos) => {
        this.pensamentos = pensamentos ? pensamentos : [];

        const params: Params = {
          [nomeFiltro]: this.favoritados,
        };

        this.routerService.parametrizarRota(params);
      });
  }

  proximaPagina() {
    const params = this.paginacaoService.proximaPagina(
      this.routerService.queryParams,
    );
    this.listarPaginado(params);
  }

  paginaAnterior() {
    const params = this.paginacaoService.paginaAnterior(
      this.routerService.queryParams,
    );
    this.listarPaginado(params);
  }

  trackByFn(i: number, pensamento: IPensamento) {
    return i;
  }
}
