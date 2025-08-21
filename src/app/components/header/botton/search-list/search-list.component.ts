import { Component, Input } from '@angular/core';
import { ProductInterfeis } from '../../../../Interfesis/Product.interfeis';

@Component({
  selector: 'app-search-list',
  imports: [],
  templateUrl: './search-list.component.html',
  styleUrl: './search-list.component.scss'
})
export class SearchListComponent {
 @Input() products!:Array<ProductInterfeis>;
}
