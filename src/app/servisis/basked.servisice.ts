import { Injectable } from "@angular/core";
import { ProductInterfeis } from "../Interfesis/Product.interfeis";
import{BasketItemInterface} from "../Interfesis/basked.item.interfeis"
import { Subject } from "rxjs";
import { BaskedTotalInterfeis } from "../Interfesis/Basced-total-info-interfeis";

@Injectable ({
    providedIn: 'root'
})


export class BascrdService {
   private basketItems:Array<BasketItemInterface> = [];
   public countSubject = new Subject<number>();


   constructor() {
    const products = localStorage.getItem('basket');
    if(products){
      this.basketItems = JSON.parse(products);
    }
   }


   public getTotalPraice(): BaskedTotalInterfeis  {
    let  discauntPrice = 0;
    let realTotalPrice = 0;

    this.basketItems.forEach((item:BasketItemInterface) => {
      discauntPrice += item.totalPrice || 0;
      realTotalPrice +=  item.realPrice || 0;
    })
     return {
       count:this.getCaunt(),
       discountedTotal: discauntPrice,
       realTotalPrice: realTotalPrice,
       discount: realTotalPrice - discauntPrice
     }
   }


   public getCaunt():number{
    let caunt = 0;
    this.basketItems.forEach((item) => {
      caunt += item.count
    })
    return caunt;
   }


  public  addProduct(product:ProductInterfeis,plus = true): void {
    const baskedProduct = this.basketItems.find(
        (item:BasketItemInterface) => item.product.id === product.id
    );
    if(baskedProduct){
      if(plus){
        baskedProduct.count ++;
        this.ubdeitPrice(baskedProduct)
      }else{
        if(baskedProduct.count <= 1){
          const index = this.basketItems.findIndex((item:BasketItemInterface) =>
          item.product.id === product.id);
          this.basketItems.splice(index,1);
        }else{
          baskedProduct.count --;
          this.ubdeitPrice(baskedProduct)
        }
        
      }
       
    } else{
        const baskedItem = {
          product: product,
          count: 1
        }
        this.ubdeitPrice(baskedItem)
        this.basketItems.push(baskedItem);
    }
      this.ubdeitCount()
    
  }


  private ubdeitCount():void{
    localStorage.setItem('basket',JSON.stringify(this.basketItems))
    const caunt = this.getCaunt();
    this.countSubject.next(caunt)
  }
  
    public getProduct():Array<BasketItemInterface>{
      return this.basketItems;
    }
    
  private ubdeitPrice(baskedItem:BasketItemInterface):void {
        baskedItem.realPrice = baskedItem.product.price * baskedItem.count;
        baskedItem.totalPrice = Math.ceil(baskedItem.realPrice -  baskedItem.product.price * baskedItem.count *
         baskedItem.product.discountPercentage / 100);
  }


  public dilitProduct(basced:Array<BasketItemInterface>,product:BasketItemInterface):void {
        if(product && product.product ){
          const index = basced.findIndex((item:BasketItemInterface) =>
          item.product.id === product.product.id);
          if(index!== -1){
            basced.splice(index,1); 
            this.ubdeitCount()  
          }
   }
     
  }

}

