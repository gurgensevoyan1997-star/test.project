import { Component } from '@angular/core';



@Component({
  selector: 'app-slaider',
  imports: [],
  templateUrl: './slaider.component.html',
  styleUrl: './slaider.component.scss'
})
export class SlaiderComponent {

  constructor(){
  
  }

  index:number = 0;
  imgSlaider:Array<String> = ['images/slaider2 (1).png','images/slaider2 (2).png',
    'images/slaider4.png','images/slaider5.png','images/slaider6.png','images/slaider7.png',
    'images/slaider8.png'];



  public rait ():void{
    if(this.index < this.imgSlaider.length-1){
      this.index++
    } else{
      this.index = 0;
    }
  }

  public left():void{
    if(this.index > 0){
      this.index--;
    }
  }

}
