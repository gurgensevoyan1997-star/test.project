import { Component } from '@angular/core';
import { BasketCartComponent } from './basket-cart/basket-cart.component';
import { BasketItemInterface } from '../../Interfesis/basked.item.interfeis';
import { BascrdService } from '../../servisis/basked.servisice';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-basket',
  imports: [RouterLink, BasketCartComponent],
  templateUrl: './basket.component.html',
  styleUrl: './basket.component.scss'
})
export class BasketComponent {
   // Output
   // Input
   // Ppoxakanner

   
   // Funkciaoneric amena arachiny constructory u mnacacy
   
     bascedProducts: Array<BasketItemInterface> = [];


     constructor (private baascedServis:BascrdService){
      this.bascedProducts = baascedServis.getProduct()
      console.log(this.bascedProducts)
     }

}
