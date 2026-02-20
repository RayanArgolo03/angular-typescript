import { AfterViewInit, Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[autofocusAngular]',
})
export class AutofocusDirective implements AfterViewInit {
  constructor(private host: ElementRef<HTMLInputElement>) {}

  ngAfterViewInit(): void {
    this.host.nativeElement.focus();
  }
}
