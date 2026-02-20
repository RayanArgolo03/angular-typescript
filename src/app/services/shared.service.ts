import { Injectable, signal } from '@angular/core';
import { IPensamento } from './../interfaces/pensamento.interface';

@Injectable({
  providedIn: 'root',
})
export class SharedService {
  contadorSignal = signal<number>(0);
  pensamentoNaoEnviado = signal<IPensamento>(null!);

  readonly tamanhoMaximoPensamento = 2;

  constructor() {}

  get contador() {
    return this.contadorSignal();
  }

  incrementarContador() {
    this.contadorSignal.update((c) => c + 1);
  }

  salvarPensamentoNaoEnviado(pensamento: IPensamento) {
    this.pensamentoNaoEnviado.set({ ...pensamento });
  }
}
