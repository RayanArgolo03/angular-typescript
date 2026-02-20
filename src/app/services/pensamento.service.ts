import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';
import { IPaginacao } from '../interfaces/paginacao.interface';
import { IPensamento } from './../interfaces/pensamento.interface';

@Injectable({
  providedIn: 'root',
})
export class PensamentoService {
  private static readonly URL_API = 'http://localhost:3000/pensamentos';

  //Cache total pensamentos
  private $quantidadePensamentos = new BehaviorSubject<number>(-1);

  constructor(private readonly http: HttpClient) {}

  persistir(pensamento: IPensamento): Observable<IPensamento> {
    return this.http.post<IPensamento>(PensamentoService.URL_API, pensamento);
  }

  countQuantidadePensamentos(): Observable<number> {
    if (this.$quantidadePensamentos.getValue() > -1) {
      return this.$quantidadePensamentos.asObservable();
    }

    let params = new HttpParams().append('_page', 1);

    return this.http
      .get<IPensamento[]>(PensamentoService.URL_API, {
        params,
        observe: 'response',
      })
      .pipe(
        map((response) => {
          const total = Number(response.headers.get('X-Total-Count'));

          return total;
        }),
        tap((total) => this.$quantidadePensamentos.next(total)),
      );
  }

  listarPaginado(paginacao: IPaginacao): Observable<IPensamento[]> {
    const params = new HttpParams()
      .append('_page', paginacao.page)
      .append('_limit', paginacao.limit);

    return this.http.get<IPensamento[]>(PensamentoService.URL_API, { params });
  }

  listarPensamento(id: number): Observable<IPensamento> {
    const url = PensamentoService.URL_API + '/' + id;
    return this.http.get<IPensamento>(url);
  }

  listarPensamentosPorFiltro(
    nomeFiltro: string,
    filtro: any,
  ): Observable<IPensamento[]> {
    const params = new HttpParams().append(`${nomeFiltro}`, filtro);

    return this.http.get<IPensamento[]>(PensamentoService.URL_API, {
      params,
    });
  }

  atualizar(
    pensamentoAtual: IPensamento,
    pensamento: IPensamento,
  ): Observable<IPensamento> {
    const url = PensamentoService.URL_API + '/' + pensamento.id;

    const temCampoIgual = Object.values(pensamentoAtual).some(
      (valor) =>
        typeof valor !== 'number' && Object.values(pensamento).includes(valor),
    );

    return temCampoIgual
      ? this.http.patch<IPensamento>(url, pensamento)
      : this.http.put<IPensamento>(url, pensamento);
  }

  deletar(id: number): Observable<void> {
    const url = PensamentoService.URL_API + '/' + id;
    return this.http.delete<void>(url);
  }
}
