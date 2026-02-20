import { Injectable } from '@angular/core';
import {
  ActivatedRoute,
  NavigationBehaviorOptions,
  Params,
  Router,
} from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RouterService {
  constructor(
    private readonly router: Router,
    private readonly _activatedRoute: ActivatedRoute,
  ) {}

  get ultimaNavegacao() {
    return this.router.lastSuccessfulNavigation;
  }

  get activatedRoute(): ActivatedRoute {
    return this._activatedRoute;
  }

  get urlAtual() {
    return this.router.url;
  }

  get queryParams() {
    return this._activatedRoute.snapshot.queryParams;
  }

  navegarPelaUrl(url: string, opcoes?: NavigationBehaviorOptions) {
    return this.router.navigateByUrl(url, opcoes);
  }

  parametrizarRota(params: Params) {
    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams: params,
      queryParamsHandling: 'merge',
    });
  }

  capturarParametroPassado(nomeParam: string): string | null {
    return this._activatedRoute.snapshot.paramMap.get(nomeParam);
  }

  capturarQueryParams(): Observable<Params> {
    return this._activatedRoute.queryParams;
  }
}
