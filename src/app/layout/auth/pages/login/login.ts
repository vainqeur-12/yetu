import { Component,inject } from '@angular/core';
import { Userservice } from '../../service/userservice';
import { Router } from '@angular/router';
import { FormControl,
   FormGroup,
   ReactiveFormsModule,
   Validators,
   ValidationErrors} from '@angular/forms';
import { Auth } from '../../../../core/service/auth';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  router = inject(Router)
  userService = inject(Userservice)
  authService = inject(Auth)
  

  form = new FormGroup({
    email: new FormControl('',{validators: [Validators.required, Validators.minLength(5), Validators.maxLength(32)],nonNullable:true}),
    password: new FormControl('',{validators: [Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/)],nonNullable:true})
  },)

   submit(){
    const loginUser = this.form.getRawValue()
    this.userService.login(loginUser).subscribe({
      next: (response:any)=>{
        // console.log('Full response:', response);
        // console.log('Token:', response.access_token);
        // console.log('User:', response.user);
        this.authService.login(response.access_token, response.user)
        this.router.navigate(['/choose']);
      }
    })
    this.form.reset()
     
  }

}
