import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

 
  

  formData = new FormGroup({

     card: new FormControl('',[
      Validators.required,
      Validators.minLength(16),
      Validators.maxLength(16)
      ]
    ),
     month: new FormControl(null,[Validators.required]),
     year: new FormControl(null,[Validators.required, Validators.min(2024)]),
     fullname: new FormControl(null,[Validators.required,Validators.minLength(4)])
  })

   error = false;


  public save():void{
    this.error = true;
    console.log(this.formData.valid)

  //   if(this.formData.vald){
  //     alert('hajoxutyamb lracvec bolor daster@')
  //   } else{
  //     alert('chisht lracreq bolor karmir ezragcerov nerkvac daster@ daster@')
  //   }
  }

}
