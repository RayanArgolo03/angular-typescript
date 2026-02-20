import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'trincar',
})
export class TrincaStringPipe implements PipeTransform {
  transform(value: string): string {
    return !value ? '' : value.trim();
  }
}
