import { NgClass, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IPensamento } from '../../../interfaces/pensamento.interface';
import { PensamentoService } from '../../../services/pensamento.service';
import { RouterService } from '../../../services/router.service';
import { SharedService } from '../../../services/shared.service';

@Component({
  selector: 'app-pensamento-modelo',
  imports: [NgClass, RouterLink],
  providers: [PensamentoService],
  templateUrl: './pensamento-modelo.component.html',
  styleUrl: './pensamento-modelo.component.scss',
})
export class PensamentoModeloComponent {
  private _pensamento: IPensamento | undefined = undefined;

  @Output() tamanhoPensamento = new EventEmitter<number>();

  pensamentoGrande = false;

  constructor(
    protected readonly shared: SharedService,
    protected readonly pensamentoService: PensamentoService,
    private readonly routerService: RouterService,
  ) {}

  @Input() set pensamentoAtual(pensamentoCriado: IPensamento) {
    if (!pensamentoCriado) return;
    this._pensamento = pensamentoCriado;

    const tamanho = pensamentoCriado.pensamento.length;

    this.pensamentoGrande = tamanho > this.shared.tamanhoMaximoPensamento;

    this.tamanhoPensamento.emit(tamanho);
  }

  get pensamentoAtual() {
    return this._pensamento!;
  }

  get id() {
    return this.pensamentoAtual.id;
  }

  get favoritado() {
    return this.pensamentoAtual.favoritado;
  }

  favoritarPensamento() {
    const pensamentoNaoAtualizado = { ...this.pensamentoAtual };

    this.pensamentoAtual.favoritado = !this.pensamentoAtual.favoritado;

    this.pensamentoService
      .atualizar(pensamentoNaoAtualizado, this.pensamentoAtual)
      .subscribe({
        error: () => alert('Não foi possível favoritar o pensamento!'),
      });
  }

  excluirPensamento() {
    this.pensamentoService.deletar(this.pensamentoAtual.id).subscribe(() => {
      this.recarregarPagina();
    });
  }

  recarregarPagina() {
    const urlAtual = this.routerService.urlAtual;

    this.routerService
      .navegarPelaUrl('/', { skipLocationChange: true })
      .then(() => {
        this.routerService.navegarPelaUrl(urlAtual);
      });
  }
}
