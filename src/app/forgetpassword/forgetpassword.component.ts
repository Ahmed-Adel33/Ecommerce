import { Router } from '@angular/router';
import { AuthService } from './../auth.service';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-forgetpassword',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './forgetpassword.component.html',
  styleUrl: './forgetpassword.component.scss'
})
export class ForgetpasswordComponent {
  constructor(private _AuthService:AuthService,private tostar:ToastrService,private Router:Router){}
  step:number=1;
verfiyEmail=new FormGroup({
  email:new FormControl('',[Validators.required,Validators.email]),
})

verfiyCode=new FormGroup({
  resetCode: new FormControl('', [Validators.required, Validators.pattern(/^\[0-9]{6}$/)]),

})

resetPassword=new FormGroup({
    email:new FormControl('',[Validators.required,Validators.email]),
   newPassword: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
    ]),
})

verifyEmailSubmit(){
  //submit  gey value email form1  set form 3  inside email
 let emailValue = this.verfiyEmail.get('email')?.value; // value email
  // this.resetPassword.get('email')?.patchValue(emailValue)
  this._AuthService.setEmailVerfiy(this.verfiyEmail.value).subscribe({
    next:(res)=>{
      console.log(res);
      if(res.statusMsg=='success'){
        this.step=2;
      }
      this.tostar.success('Email verify succuss')
    },error:(err)=>{
      console.log(err.error.message);
    }
  })
}

verifyCodeSubmit(){
  this._AuthService.setcodeVerfiy(this.verfiyCode.value).subscribe({
    next:(res)=>{
      console.log(res);
      if(res.status=='Success'){
        this.step=3;
      }
      this.tostar.success('Code verify succuss')
    },error:(err)=>{
      console.log(err.error.message);
    }
  })
}

verifyPasswordSubmit(){
  this._AuthService.setResetPassword(this.resetPassword.value).subscribe({
    next:(res)=>{
      console.log(res);
     localStorage.setItem('userToken',res.token)
      this.Router.navigate(['/home']);
    },error:(err)=>{
      console.log(err.error.message);
    }
  })
}
}
