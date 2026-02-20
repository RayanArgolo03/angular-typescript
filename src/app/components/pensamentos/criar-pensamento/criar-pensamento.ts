import { NgIf } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TrincaStringDirective } from '../../../directives/trinca-string.directive';
import { IPensamento } from '../../../interfaces/pensamento.interface';
import { TrincaStringPipe } from '../../../pipes/trinca-string.pipe';
import { PensamentoService } from '../../../services/pensamento.service';
import { Modelo } from '../../../types/modelo.type';
import { SharedService } from './../../../services/shared.service';
@Component({
  selector: 'app-criar-pensamento',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    NgIf,
    RouterLink,
    TrincaStringDirective,
  ],
  providers: [TrincaStringPipe, PensamentoService],
  templateUrl: './criar-pensamento.html',
  styleUrl: './criar-pensamento.scss',
})
export class CriarPensamento implements OnInit, OnDestroy {
  private readonly formBuilder = inject(FormBuilder);

  form = this.formBuilder.group({
    pensamento: ['', Validators.required],
    autoria: [{ value: '', disabled: true }, Validators.required],
    modeloSelecionado: new FormControl<Modelo>('', Validators.required),
  });

  mostrarModelos = false;

  constructor(
    protected readonly sharedService: SharedService,
    protected readonly pensamentoService: PensamentoService,
  ) {}

  /**
   * Retorna estado anterior do pensamento se página foi trocada
   * Ativa e desativa input de autoria e modelo selecionado
   */
  ngOnInit(): void {
    this.habilitarAutoria();
    this.habilitarModelo();

    const pensamentoNaoEnviado: IPensamento =
      this.sharedService.pensamentoNaoEnviado();

    if (pensamentoNaoEnviado) {
      this.formValues = pensamentoNaoEnviado;

      if (this.pensamento.autoria) {
        this.mostrarModelos = true;
      }
    }
  }

  habilitarAutoria() {
    this.form.controls.pensamento.valueChanges.subscribe((valor) => {
      if (valor && valor.trim()) {
        this.form.controls.autoria.enable();
      } else {
        this.form.controls.autoria.disable();
        this.form.controls.autoria.setValue('');
      }
    });
  }

  habilitarModelo() {
    this.form.controls.autoria.valueChanges.subscribe((valor) => {
      if (valor && valor.trim()) {
        this.mostrarModelos = true;
      } else {
        this.form.patchValue({
          modeloSelecionado: '',
        });
        this.mostrarModelos = false;
      }
    });
  }

  /**
   * Persiste estado anterior do pensamento se página foi trocada
   */
  ngOnDestroy(): void {
    if (this.pensamento) {
      this.sharedService.salvarPensamentoNaoEnviado(this.pensamento);
    }
  }

  get placeholderAutoria() {
    return this.ideia && this.ideia.trim().length > 0
      ? 'Digite a autoria'
      : 'Precisa de pensamento primeiro..';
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

  get ideia() {
    return this.form.controls['pensamento'].value!;
  }

  get autoria() {
    return this.form.controls['autoria'].value!;
  }

  get modeloSelecionado() {
    return this.form.controls['modeloSelecionado'].value!;
  }

  get pensamento(): IPensamento {
    return {
      id: 0,
      pensamento: this.ideia,
      autoria: this.autoria,
      modeloSelecionado: this.modeloSelecionado,
      dataCriacao: new Date(),
      favoritado: false,
    };
  }

  set formValues(pensamentoNaoEnviado: IPensamento) {
    this.form.patchValue(pensamentoNaoEnviado);
  }

  criarPensamento() {
    if (this.form.invalid) return;

    this.pensamentoService.persistir(this.pensamento).subscribe({
      next: () => {
        this.sharedService.incrementarContador();
        console.log('Deu bom');
        this.form.reset();
      },
      error: () => {
        alert('Deu ruim');
      },
    });
  }

  limparModelo() {
    this.form.patchValue({
      modeloSelecionado: '',
    });
  }
}
