import { NgIf } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  FormsModule,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TrincaStringDirective } from '../../../directives/trinca-string.directive';
import { Rotas } from '../../../enums/rotas.enum';
import { IPensamento } from '../../../interfaces/pensamento.interface';
import { ControlContainerComponent } from '../../../services/control-container.component';
import { RouterService } from '../../../services/router.service';
import { Modelo } from '../../../types/modelo.type';
import { PensamentoService } from './../../../services/pensamento.service';
import { SharedService } from './../../../services/shared.service';

@Component({
  selector: 'app-atualizar-pensamento',
  imports: [
    FormsModule,
    NgIf,
    RouterLink,
    ReactiveFormsModule,
    TrincaStringDirective,
    ControlContainerComponent,
  ],
  providers: [PensamentoService, RouterService],
  templateUrl: './atualizar-pensamento.component.html',
  styleUrl: './atualizar-pensamento.component.scss',
})
export class AtualizarPensamentoComponent implements OnInit {
  private readonly fb = inject(NonNullableFormBuilder);

  tamanhoMinimoAutoria = 4;
  tamanhoMaximoAutoria = 15;

  idPensamentoRecuperado: number = 0;

  form = this.fb.group({
    pensamento: ['', Validators.required],
    autoria: [
      '',
      [
        Validators.required,
        Validators.minLength(this.tamanhoMinimoAutoria),
        Validators.maxLength(this.tamanhoMaximoAutoria),
      ],
    ],
    modeloSelecionado: this.fb.control<Modelo>('', Validators.required),
    favoritado: [false, Validators.required],
  });

  pensamentosRouter = `/${Rotas.PENSAMENTOS}`;

  conteudoVazio = 'Vazio';

  constructor(
    protected readonly sharedService: SharedService,
    private readonly pensamentoService: PensamentoService,
    private readonly routerService: RouterService,
  ) {}

  ngOnInit(): void {
    const id = this.routerService.capturarParametroPassado('id');

    if (!id) {
      alert('Pensamento inexistente!');
      this.routerService.navegarPelaUrl(this.pensamentosRouter);
      return;
    }

    this.pensamentoService
      .listarPensamento(parseInt(id))
      .subscribe((pensamento) => {
        if (pensamento) {
          this.formValues = pensamento;
          this.idPensamentoRecuperado = pensamento.id;
        } else {
          alert('Pensamento inexistente!');
          this.routerService.navegarPelaUrl(this.pensamentosRouter);
        }
      });

    this.habilitarAutoria();
  }

  get ideia() {
    return this.form.controls['pensamento'].value;
  }

  get ideiaControl() {
    return this.form.controls.pensamento;
  }

  get autoriaControl() {
    return this.form.controls.autoria;
  }

  get modeloSelecionadoControl() {
    return this.form.controls.modeloSelecionado;
  }

  get autoria() {
    return this.form.controls['autoria'].value;
  }

  get modeloSelecionado() {
    return this.form.controls['modeloSelecionado'].value;
  }

  get pensamento(): IPensamento {
    return {
      id: this.idPensamentoRecuperado,
      pensamento: this.ideia,
      autoria: this.autoria,
      modeloSelecionado: this.modeloSelecionado,
      dataCriacao: new Date(),
      favoritado: false,
    };
  }

  set formValues(pensamentoAtual: IPensamento) {
    this.form.patchValue(pensamentoAtual);
  }

  getMensagemIdeiaCard() {
    const teste = this.ideia ?? this.conteudoVazio!;
    return this.ideia || this.conteudoVazio;
  }

  getMensagemAutoriaCard() {
    return this.autoria || this.conteudoVazio;
  }

  limparModelo() {
    this.form.patchValue({
      modeloSelecionado: '',
    });
  }

  habilitarAutoria() {
    this.form.controls.pensamento.valueChanges.subscribe((value) => {
      if (value) this.form.controls.autoria.enable();
      else {
        this.form.controls.autoria.disable();
        this.form.patchValue({
          autoria: '',
        });
      }
    });
  }

  atualizarPensamento() {
    if (this.form.invalid) {
      return;
    }

    this.pensamentoService.listarPensamento(this.pensamento.id).subscribe({
      next: (pensamentoAtual) => {
        if (pensamentoAtual) {
          this.pensamentoService
            .atualizar(pensamentoAtual, this.pensamento)
            .subscribe({
              next: () => {
                this.routerService.navegarPelaUrl(this.pensamentosRouter);
              },
              error: (e) => {
                alert('Deu ruim na atualização: ' + (e as Error).message);
              },
            });
        } else {
          alert('Deu ruim na atualização: Esse pensamento não existe');
        }
      },
      error: (e) => {
        alert('Nem buscar buscou..' + (e as Error).message);
      },
    });
  }
}
