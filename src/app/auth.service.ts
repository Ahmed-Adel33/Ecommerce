import { Ilogin, User } from './user';
import { HttpClient } from '@angular/common/http';
import { afterNextRender, Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  setUserName(){
    
                 let token:any = localStorage.getItem('token');
                  let decodedToken:any = jwtDecode(token);
                  this.username.next(decodedToken.name);
  }
    username:BehaviorSubject<string>=new BehaviorSubject('');
  islogin:BehaviorSubject<boolean> =new BehaviorSubject(false); //like obserbale use with var
//run one time after every refresh
  constructor(private _HttpClient:HttpClient) {
    afterNextRender(()=>{
      if(localStorage.getItem('token')!==null){
        this.islogin.next(true);
        this.setUserName();
      }else{
        this.islogin.next(false);
      }
    })
   }
 
  signUp(userData:User):Observable<any>{
   return this._HttpClient.post('https://ecommerce.routemisr.com/api/v1/auth/signup',userData)

  }
  signin(userlogin:Ilogin):Observable<any>{
      return this._HttpClient.post('https://ecommerce.routemisr.com/api/v1/auth/signin',userlogin)
 
  }
  setEmailVerfiy(data:object):Observable<any>{
    return this._HttpClient.post('https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords',data)
  }
    setcodeVerfiy(data:object):Observable<any>{
    return this._HttpClient.post('https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode',data)
  }
     setResetPassword(data:object):Observable<any>{
    return this._HttpClient.put('https://ecommerce.routemisr.com/api/v1/auth/resetPassword',data)
  }
   logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.islogin.next(false);
    this.username.next('');
  }
  getUserIdFromToken(): string | null {
  const token = localStorage.getItem('token');
  if (!token) return null;

  try {
    // نفك التوكن ونستخرج منه البيانات
    const decodedToken: any = jwtDecode(token);
    console.log('Decoded Token:', decodedToken); // عشان تشوف شكله في الـ console

    // بعض الـ tokens بيكون فيها id أو _id
    return decodedToken.id || decodedToken._id || null;
  } catch (error) {
    console.error('Error decoding token:', error);
    return null;
  }
  }
}
