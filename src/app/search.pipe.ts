import { Pipe, PipeTransform } from '@angular/core';
import { product } from './products';

@Pipe({
  name: 'search',
  standalone: true
})
export class SearchPipe implements PipeTransform {

  transform(products:product[],searchTerm:string) {
    return products.filter((item)=>item.title.includes(searchTerm));
  }

}
