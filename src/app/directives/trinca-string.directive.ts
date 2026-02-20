import { Directive, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appTrincaString]',
})
export class TrincaStringDirective {
  constructor(private readonly ngControl: NgControl) {}

  @HostListener('blur')
  onBlur() {
    const input = this.ngControl.value;
    if (!input) return;

    const inputTrincado = input.trim();
    this.ngControl.control!.setValue(inputTrincado);
  }
}
