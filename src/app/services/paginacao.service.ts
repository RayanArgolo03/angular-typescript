import { Injectable } from '@angular/core';
import { Params } from '@angular/router';
import { IPaginacao } from '../interfaces/paginacao.interface';

@Injectable({
  providedIn: 'root',
})
export class PaginacaoService {
  elementosPorPagina = '1';
  paginaAtual = '1';

  hasProximaPagina = false;
  hasPaginaAnterior = false;

  constructor() {}

  paginar(quantidadePensamentos: number, params: Params): [IPaginacao, Params] {
    let paginacao: IPaginacao;
    let totalPaginas: number;

    if (Object.keys(params).length < 1) {
      params = {
        _page: this.paginaAtual,
        _limit: this.elementosPorPagina,
      };
      paginacao = {
        page: this.paginaAtual,
        limit: this.elementosPorPagina,
      };

      totalPaginas = Math.ceil(
        quantidadePensamentos / Number(this.elementosPorPagina),
      );

      this.hasProximaPagina = Number(this.paginaAtual) < totalPaginas;
      this.hasPaginaAnterior = false;
    } else {
      paginacao = {
        page: params['_page'],
        limit: params['_limit'],
      };

      totalPaginas = Math.ceil(
        quantidadePensamentos / Number(params['_limit']),
      );

      const page = Number(params['_page']);

      this.hasProximaPagina = page < totalPaginas;
      this.hasPaginaAnterior = page > 1;
    }

    return [paginacao, params];
  }

  proximaPagina(params: Params): Params {
    const paginaAtual = params['_page'];
    const proximaPagina = Number(paginaAtual) + 1;

    params['_page'] = proximaPagina.toString();
    return params;
  }

  paginaAnterior(params: Params): Params {
    const paginaAtual = params['_page'];
    const paginaAnterior = Number(paginaAtual) - 1;

    params['_page'] = paginaAnterior.toString();
    return params;
  }
}
