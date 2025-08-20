import { CommonModule, JsonPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { UserInterface } from '../interfaces/userinterface';
import { UserManagementService } from '../services/user-management.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent implements OnInit {
 users: Array<UserInterface> = [];
 userForm = new FormGroup({
    firstName: new FormControl('', [Validators.required]),
    lastName: new FormControl('', [Validators.required]),
    age: new FormControl(1, [
      Validators.required,
      Validators.min(1),
      Validators.max(110)
    ]),
    gender: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email])
 })

 constructor(
  private userManagementService: UserManagementService,
  private router: Router
) {}

 ngOnInit(): void {
   this.userManagementService.getUsers().subscribe((data: Array<UserInterface>) => {
      this.users = data;
   })
 }

 playGame(): void {
    const type = 'rwer';
    const id = 45;

    this.router.navigate(['/play'], {
      state: this.users
    });

 }

 saveUser(): void {
  if (this.userForm.invalid) {
    alert('Bolory lracru');
    return;
  }

  const user: UserInterface = this.userForm.value as UserInterface;
  user.id = this.users.length + 1;
  this.userForm.reset();
  this.users.unshift(user);
 }

}
