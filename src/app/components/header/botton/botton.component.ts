import { Component, EventEmitter, Output } from '@angular/core';
import { UserInterfeis } from '../../../Interfesis/userInterfeis';
import { RouterLink } from '@angular/router';
import { SearchComponent } from './search/search.component';
import { SearchListComponent } from './search-list/search-list.component';
import { ProductInterfeis } from '../../../Interfesis/Product.interfeis';
import { BascrdService } from '../../../servisis/basked.servisice';

@Component({
  selector: 'app-botton',
  imports: [RouterLink,SearchComponent,SearchListComponent],
  templateUrl: './botton.component.html',
  styleUrl: './botton.component.scss'
})
export class BottonComponent {

 

 
  @Output() sidebarChenge = new EventEmitter<boolean>();
  isOpend: boolean = false;
  products:Array<ProductInterfeis> = [];
  caunt:number = 0


    constructor (private bascrdServis:BascrdService){
      this.caunt = bascrdServis.getCaunt();
    this.bascrdServis.countSubject.subscribe((data) => {
      this.caunt = data;
    });
    
  }

  newProducts(products:Array<ProductInterfeis>): void {
    this.products = products 
  }
  
  toggle():void {
     this.isOpend = !this.isOpend;
     this.sidebarChenge.emit(this.isOpend);
  }

}
