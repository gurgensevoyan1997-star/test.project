import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { ContentComponent } from "./components/content/content.component";
import { FooterComponent } from './components/footer/footer.component';
import { SierbarComponent } from './components/sierbar/sierbar.component';
import { RouterOutlet } from '@angular/router';
import { ScrollService } from './servisis/scroll.service';



@Component({
  selector: 'app-root',
  imports: [HeaderComponent,FooterComponent,SierbarComponent,RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'wilberris';
   isOpend: boolean = false;

   constructor(
    private scrollService:ScrollService
   ){
    
   }

  sidebarToggle(value:boolean):void{
    this.isOpend = value;
  }

  scrollEvent(event:unknown):void{
    this.scrollService.scrollSubject.next(event)
  }
}
