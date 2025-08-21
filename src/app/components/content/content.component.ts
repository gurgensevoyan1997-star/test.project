import { Component } from '@angular/core';
import { SlaiderComponent } from './slaider/slaider.component';
import { ProductListComponent } from './product-list/product-list.component';


@Component({
  selector: 'app-content',
  imports: [SlaiderComponent,ProductListComponent],
  templateUrl: './content.component.html',
  styleUrl: './content.component.scss'
})
export class ContentComponent {

}
