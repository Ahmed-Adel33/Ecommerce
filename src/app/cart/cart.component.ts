import { CartService } from './../cart.service';
import { Component } from '@angular/core';
import { Cart, CartDetails, cartProduct } from '../products';
import { RouterLink, RouterModule } from "@angular/router";
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink,RouterModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
cartData!:cartProduct[];
cartDetails!:CartDetails;
cartprice!:Cart;
  constructor(private _CartService:CartService,private tostar:ToastrService){}
  ngOnInit(): void {
    this._CartService.getCart(localStorage.getItem('token')).subscribe({
      next:(res)=>{
        console.log(res);
        this.cartData=res.data.products;
        this.cartDetails=res;
        this.cartprice=res.data;

      },error:(err)=>{
        console.log(err);

      }
    })
    
  }

  updateProductCount(id:string,count:number){
    this._CartService.updateProductCount(id,count,localStorage.getItem('token')).subscribe({
      next:(res)=>{
        console.log(res);
        
        this.cartData=res.data.products;
        this.cartDetails=res;
        this.cartprice=res.data;
                this.tostar.success('product updated');

      },
    })
  }
  deleteCartItem(id:string){
    this._CartService.removeSpecificCartItem(id,localStorage.getItem('token')).subscribe({
      next:(res)=>{
        console.log(res);
        
        this.cartData=res.data.products;
        this.cartDetails=res;
        this.cartprice=res.data;
                this.tostar.error('producted deleted');

      }
    })
  }

}
