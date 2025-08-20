import { AfterViewChecked, AfterViewInit, Component, OnInit } from '@angular/core';
import { UserManagementService } from '../services/user-management.service';
import { ActivatedRoute, Router } from '@angular/router';
import { UserInterface } from '../interfaces/userinterface';

@Component({
  selector: 'app-play',
  imports: [],
  templateUrl: './play.component.html',
  styleUrl: './play.component.scss'
})
export class PlayComponent {
  counter = 10;
  winner: UserInterface | null = null;
  
  constructor(
    private router: Router
  ) {
      const navigation = this.router.getCurrentNavigation();
      const users: Array<UserInterface> = (navigation?.extras.state || []) as Array<UserInterface>;

      const intervalNumber = setInterval(() => {
          this.counter--;
          if (this.counter === 0) {
            clearInterval(intervalNumber);  
            const winnerIndex = Math.floor(Math.random() * users.length);
            this.winner = users[winnerIndex];
          }
       }, 1000)
  }
}
