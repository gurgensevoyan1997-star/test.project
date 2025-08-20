import { Component } from '@angular/core';
import { UserInterfeis } from '../../interfeisis/usersinterfes';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-user-detalis',
  imports: [],
  templateUrl: './user-detalis.component.html',
  styleUrl: './user-detalis.component.scss'
})
export class UserDetalisComponent {

  userDetalis: Array<UserInterfeis> = [];


  constructor(private route:Router){
    const navigeit = this.route.getCurrentNavigation();
    const user:UserInterfeis | null = ((navigeit?.extras?.state as UserInterfeis) || null);
    if(user){
      this.userDetalis.push(user);
    }
    
  }


  public back():void{
    this.route.navigate(['users']);
  }

}
