import { Component, EventEmitter, Output } from '@angular/core';
import { TopComponent } from './top/top.component';
import { BottonComponent } from "./botton/botton.component";

@Component({
  selector: 'app-header',
  imports: [TopComponent,BottonComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
 @Output() sidebarChenge = new EventEmitter<boolean>()

  hendel(value:boolean):void{
    this.sidebarChenge.emit(value);
  }

}
