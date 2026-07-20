import { Component, inject,  } from '@angular/core';
import { RouterLink,Router } from '@angular/router';
import { FormControl,
   FormGroup,
   ReactiveFormsModule,
   AbstractControl,
   Validators,
   ValidationErrors} from '@angular/forms';
import { Userservice } from '../../service/userservice';
import { Auth } from '../../../../core/service/auth';

@Component({
  selector: 'app-register',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})


export class Register {
  router = inject(Router)
  userService = inject(Userservice)
  authService = inject(Auth)

  form = new FormGroup({
    name: new FormControl('',{nonNullable:true}),
    email: new FormControl('',{validators: [Validators.required, Validators.minLength(5), Validators.maxLength(32)],nonNullable:true}),
    password: new FormControl('',{validators: [Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/)],nonNullable:true}),
    password_confirmation: new FormControl('',{validators: [Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/)],nonNullable:true}),
  },)

  passwordMatchValidators(control: AbstractControl):ValidationErrors | null {
    const Password = control.get('Password')?.value;

    const confrimedPassword = control.get('confrimedPassword')?.value;
    if(Password !== confrimedPassword){
      return{
        passwordMismatch: true
      }
    }

    return null
  }

  submit(){
    this.form.markAllAsTouched();
    if(this.form.invalid){
      return;
    }else{
      // console.log(this.form.getRawValue());  
      const CreateUser = this.form.getRawValue()
      this.userService.CreateRegisterUser(CreateUser).subscribe({
          next: (response:any)=>{
            console.log(response),
            this.authService.login(response.access_token, response.user);
            this.router.navigate(['/stepper-display']);
          }
    })
     this.form.reset()
    }
  }
}
