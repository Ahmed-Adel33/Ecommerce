import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const pathGuard: CanActivateFn = (route, state) => {
 let _AuthService= inject(AuthService);
 let _Router=inject(Router);
 if(_AuthService.islogin.value){
  return true
 }else{
  _Router.navigate(['/login']);
  return false;
 }
};
