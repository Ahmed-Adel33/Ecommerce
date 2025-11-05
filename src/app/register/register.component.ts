import { AuthService } from './../auth.service';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
registerForm=new FormGroup({
  name:new FormControl(null,[Validators.required,Validators.minLength(3),Validators.maxLength(15)]),
  email:new FormControl(null,[Validators.required,Validators.email]),
  password:new FormControl(null,[Validators.required,Validators.minLength(6)]),
  rePassword:new FormControl(null,[Validators.required,Validators.minLength(6)]),
  phone:new FormControl(null,[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)]),


},
this.confirmPassword
);
constructor(private _AuthService:AuthService,private _Router:Router){}
message=null;
loading=false
register(form:any){
if(form.valid){
  this.loading=true;
 this._AuthService.signUp(form.value).subscribe({
    next:(res)=>{console.log(res);
            this._Router.navigate(['/login']);
      this.message=res.message;
      this.loading=false;
    },
    error:(err)=>{console.log(err);
      this.message=err.error.message;
            this.loading=false;

    }
  })
}
 
}
confirmPassword(form:any){
  if((form.get('password').value!==form.get('rePassword').value)){
    return {match:true}
  }else{
    return null
  }
}
ngOnInit(): void {
  //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
  //Add 'implements OnInit' to the class.
  console.log(this.registerForm);
  
}
}

//crud native
//module Forms
//2 approche form
//1- template driven form
//2- reactive forms complex

//reactive form module