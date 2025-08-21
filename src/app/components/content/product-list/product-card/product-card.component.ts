import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DiscauntPipe } from '../../../../Pipe/discaunt.pipe';
import { ProductInterfeis } from '../../../../Interfesis/Product.interfeis';
import { BascrdService } from '../../../../servisis/basked.servisice';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink,DiscauntPipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss'
})
export class ProductCardComponent {


  @Input() product!: ProductInterfeis;
  allowClick = true;
 

  constructor (private baskedService:BascrdService){

  }


  public add(event:Event): void {
    event.stopPropagation();
    this.allowClick = false;
    this.baskedService.addProduct(this.product);
  }
}
