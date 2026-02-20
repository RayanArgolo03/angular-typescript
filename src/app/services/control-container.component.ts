import { NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ControlContainer, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-control-container',
  imports: [NgIf],
  templateUrl: './control-container.component.html',
  styleUrl: './control-container.component.scss',
})
export class ControlContainerComponent {
  @Input({ required: true })
  controlName: string = '';

  @Input({ required: false })
  minLength: number = 0;

  @Input({ required: false })
  maxLength: number = 0;

  constructor(private readonly validationMessage: ControlContainer) {}

  private get form(): FormGroup {
    return this.validationMessage.control as FormGroup;
  }

  get control() {
    return this.form.controls[this.controlName];
  }
}
