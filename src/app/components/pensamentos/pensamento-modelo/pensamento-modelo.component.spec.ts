import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensamentoModeloComponent } from './pensamento-modelo.component';

describe('PensamentoModeloComponent', () => {
  let component: PensamentoModeloComponent;
  let fixture: ComponentFixture<PensamentoModeloComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensamentoModeloComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensamentoModeloComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
