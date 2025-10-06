import {Pipe, PipeTransform} from '@angular/core';
import {formatNumber} from '@angular/common';

@Pipe({
  name: 'currencyZARSpace'
})
export class CurrencyZARSpacePipe implements PipeTransform {

 transform(value: number | null | undefined): string | null {
    if (value === null || value === undefined) return null;
    const num = formatNumber(value, 'en-ZA', '1.2-2');
    return `R ${num}`;
  }

}
