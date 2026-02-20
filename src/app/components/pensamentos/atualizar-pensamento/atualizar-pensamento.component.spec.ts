import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtualizarPensamentoComponent } from './atualizar-pensamento.component';

describe('AtualizarPensamentoComponent', () => {
  let component: AtualizarPensamentoComponent;
  let fixture: ComponentFixture<AtualizarPensamentoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtualizarPensamentoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AtualizarPensamentoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
