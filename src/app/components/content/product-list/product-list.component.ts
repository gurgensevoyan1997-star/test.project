import { Component } from '@angular/core';
import { ProductInterfeis, ProductListInterfeis } from '../../../Interfesis/Product.interfeis';
import { RequestServiceService } from '../../../servisis/request-service.service';
import { ProductCardComponent } from './product-card/product-card.component';
import { ScrollService } from '../../../servisis/scroll.service';

@Component({
  selector: 'app-product-list',
  imports: [ProductCardComponent,],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent {
  products:Array<ProductInterfeis> = [];
  skip:number = 0;
  limit: number = 30;
  stop:boolean = false;
  total=0;


constructor(
  private requestService:RequestServiceService,
  private scrollService:ScrollService
){
   this.getProducts()
   this.scrollService.scrollSubject.subscribe((event:unknown) =>{
    this.onScroll(event);
   })
}


public getProducts(): void {
  this.requestService.get(`products?limit=${this.limit}&skip=${this.skip}`)
  .subscribe((data:ProductListInterfeis) => {
    this.total = data.total;
    this.products.push(...data.products); 
  })
}

public onScroll(event:any):void{
 if (this.stop){
  return;
 }


  if(event.target.clientHeight + event.target.scrollTop === event.target.scrollHeight ){
      this.skip += this.limit;
      this.getProducts();
  }
  
}


}
