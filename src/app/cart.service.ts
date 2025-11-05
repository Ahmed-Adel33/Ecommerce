import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { count } from 'node:console';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor(private _HttpClient:HttpClient) { }

  addProductToCart(pId:string,userToken:any):Observable<any>{
   return this._HttpClient.post('https://ecommerce.routemisr.com/api/v1/cart',{productId:pId},{headers:{
      token:userToken,
    },
  }
  )
  }

  getCart(userToken:any):Observable<any>{
    return this._HttpClient.get('https://ecommerce.routemisr.com/api/v1/cart',{
      headers:{token:userToken,
    },
  }
  )
  }

  updateProductCount(productId:string,ProductCount:number,usertoken:any):Observable<any>{
    return this._HttpClient.put(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`,{count:ProductCount},{
      headers:{
        token:usertoken
      }
    })
  }

  removeSpecificCartItem(id:string,usertoken:any):Observable<any>{
    return this._HttpClient.delete(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,{
      headers:{
        token:usertoken
      }
    })
  }
 
  checkOutSession(cardId:string,address:any,userToken:any):Observable<any>{
    return this._HttpClient.post(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cardId}?url=http://localhost:4200`,{shippingAddress:address},{
      headers:{
        token:userToken
      }
    })
  }
  createOrder(cardId:string,address:any,userToken:any):Observable<any>{
    return this._HttpClient.post(`https://ecommerce.routemisr.com/api/v1/orders/${cardId}`,{shippingAddress:address},{
      headers:{
        token:userToken
      }
    })
  }
  getUserOrder(UserId:string):Observable<any>{
    return this._HttpClient.get(`https://ecommerce.routemisr.com/api/v1/orders/user/${UserId}`)
  }
}
