
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discaunt'
})
export class DiscauntPipe implements PipeTransform {

  transform(price:number,discauntPercent:number): number {
    return +(price - (price*discauntPercent/100)).toFixed(2);
  }

}