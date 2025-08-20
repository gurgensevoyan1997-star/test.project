import { Component, OnInit } from '@angular/core';
import { UserInterfeis } from '../../interfeisis/usersinterfes';
import { ActivatedRoute,  Router } from '@angular/router';
import { RequestservisService } from '../../servisis/requestservis.service';

@Component({
  selector: 'app-users-list',
  imports: [],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.scss'
})
export class UsersListComponent implements OnInit {
  [x: string]: any;

  users: Array<UserInterfeis> = [];
  userId?:number;

  constructor(private router:Router,
    private requestServis:RequestservisService,
    private activateRouter:ActivatedRoute
  ){}




  ngOnInit(): void {
    this.requestServis.getUsers().subscribe((data:Array<UserInterfeis>) =>{
      this.users = data;
    })
  }

public detalis(user:UserInterfeis):void{
  this.router.navigate(['user/'+ user.id], { state: user})
}
  
  
}
