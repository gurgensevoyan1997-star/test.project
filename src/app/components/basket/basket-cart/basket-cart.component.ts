import { Component } from '@angular/core';
import { BasketItemInterface } from '../../../Interfesis/basked.item.interfeis';
import { BascrdService } from '../../../servisis/basked.servisice';
import { ProductInterfeis } from '../../../Interfesis/Product.interfeis';
import { BaskedTotalInterfeis } from '../../../Interfesis/Basced-total-info-interfeis';

@Component({
  selector: 'app-basket-cart',
  imports: [],
  templateUrl: './basket-cart.component.html',
  styleUrl: './basket-cart.component.scss'
})
export class BasketCartComponent {

  bascedProducts: Array<BasketItemInterface> = [];
  totalPrices!: BaskedTotalInterfeis;
  dilit:any



  constructor( private bascedServis:BascrdService){
      this.bascedProducts =  this.bascedServis.getProduct();
      this.totalPrices = this.bascedServis.getTotalPraice();
   }


   public plusMinus(product:ProductInterfeis, type:'plus' | 'minus'){
    const isPlus = type ==='plus';
    this.bascedServis.addProduct(product,isPlus);
    this.totalPrices = this.bascedServis.getTotalPraice();
   }


   public dilitProduct (item:BasketItemInterface):void{
    this.bascedServis.dilitProduct(this.bascedProducts,item)
  }

}
