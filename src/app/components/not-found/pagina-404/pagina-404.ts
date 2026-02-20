import { Component } from '@angular/core';
import { Rotas } from '../../../enums/rotas.enum';
import { RouterService } from '../../../services/router.service';

@Component({
  selector: 'app-pagina-404',
  templateUrl: './pagina-404.html',
  styleUrl: './pagina-404.scss',
})
export class Pagina404Component {
  rotaAnterior: string = '';
  rotaAtual: string = '';

  constructor(private readonly routerService: RouterService) {}
  voltarRota() {
    this.routerService.navegarPelaUrl(Rotas.HOME);
  }
}
