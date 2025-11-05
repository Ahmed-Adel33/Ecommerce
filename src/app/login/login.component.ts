import { AuthService } from './../auth.service';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  constructor(private _AuthService: AuthService, private _Router: Router) {}
  message = null;
  loading = false;
  loginForm = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email]),
    password: new FormControl(null, [
      Validators.required,
      Validators.minLength(6),
    ]),
  });

  onSubmit(form: any) {
    if (form.valid) {
      this.loading = true;
      console.log('Form value:', form.value);
      this._AuthService.signin(form.value).subscribe({
        next: (res) => {
          console.log(res);
          let token = res.token;
          console.log(token);
          localStorage.setItem('token', token);
          let decodedToken:any = jwtDecode(token);
          this._AuthService.username.next(decodedToken.name);
          console.log(decodedToken);
          this.message = res.message;
          this.loading = false;
          this._Router.navigate(['/home']);
          this._AuthService.islogin.next(true);
        },
        error: (err) => {
          console.log(err);
          this.message = err.error.message;
          this.loading = false;
        },
      });
    }
  }
}
