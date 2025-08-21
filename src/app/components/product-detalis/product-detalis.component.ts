import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RequestServiceService } from '../../servisis/request-service.service';
import { ProductInterfeis } from '../../Interfesis/Product.interfeis';
import Swiper from 'swiper/bundle';
import 'swiper/css/bundle';


@Component({
  selector: 'app-product-detalis',
  imports: [],
  templateUrl: './product-detalis.component.html',
  styleUrl: './product-detalis.component.scss'
})
export class ProductDetalisComponent {
    
  id!:number;
  product!:ProductInterfeis;

  constructor(
    private activatedRoute:ActivatedRoute,
    private  requestServisve:RequestServiceService
  ) {
    const id = this.activatedRoute.snapshot.paramMap.get('id')
    if(id && !isNaN(+id)){
      this.id = +id;
      this.getProductById()
    } else{
      alert('hajoxutyun')
    }
  }


  private getProductById():void {
    this.requestServisve.get('products/' + this.id)
    .subscribe((data:ProductInterfeis) => {
          this.product = data;
        setTimeout(() => {
          this.startSwiper()
        },2000)
          
    })
  }

  private startSwiper():void {
    const swiper =  new Swiper(".mySwiper", {
      effect: "cube",
      grabCursor: true,
      cubeEffect: {
        shadow: true,
        slideShadows: true,
        shadowOffset: 20,
        shadowScale: 0.94,
      },
      pagination: {
        el: ".swiper-pagination",
      },
    });
  }
  


}
