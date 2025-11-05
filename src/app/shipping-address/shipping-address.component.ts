import { ToastrService } from 'ngx-toastr';
import { CartService } from './../cart.service';
import { ActivatedRoute } from '@angular/router';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators, } from '@angular/forms';

@Component({
  selector: 'app-shipping-address',
  standalone: true,
  imports: [ReactiveFormsModule ],
  templateUrl: './shipping-address.component.html',
  styleUrl: './shipping-address.component.scss'
})
export class ShippingAddressComponent {
constructor( private _ActivatedRoute:ActivatedRoute,private _CartService:CartService,private tostar: ToastrService){}
carId!:string;
ngOnInit(): void {
this.carId=this._ActivatedRoute.snapshot.params['cardId'];
console.log(this.carId);
}
  shippingAdress=new FormGroup({
   details:new FormControl('',[Validators.required]), 
      phone:new FormControl('',[Validators.required]), 
         city:new FormControl('',[Validators.required]),    
   
   
  })

  onlinePayment(form:any){
    if(form.valid){
   this._CartService.checkOutSession(this.carId,form.value,localStorage.getItem('token')).subscribe({
    next:(res)=>{
      console.log(res.session.url);
      //hyft7  el url automatic
      location.href=res.session.url;
    },error:(err)=>{
      console.log(err.error.message)
    }
   }) 

    }
  }
  orderCash(form:any){
    if(form.valid){
      this._CartService.createOrder(this.carId,form.value,localStorage.getItem('token')).subscribe({
        next:(res)=>{
          console.log(res.data.order);
          this.tostar.success('payment success');
        },error:(err)=>{

          console.log(err.error.message);
          this.tostar.error(err.error.message);
        }
      })
    }

  }
}
