import { Component, EventEmitter, Output } from '@angular/core';
import { RequestServiceService } from '../../../../servisis/request-service.service';
import { ProductInterfeis, ProductListInterfeis } from '../../../../Interfesis/Product.interfeis';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})
export class SearchComponent {

  @Output() productListEmit = new EventEmitter<Array<ProductInterfeis>>();

  constructor(
   private recuestServis:RequestServiceService
  ){}

  search(text: string):void {
    if(!text.length){
      this.productListEmit.emit([])
      return;
    }
    this.recuestServis.get(`products/search?q=${text}`)
        .subscribe((data: ProductListInterfeis) => {
          this.productListEmit.emit(data.products)
        });
        
      
  }
}
