import { ActivatedRoute } from '@angular/router';
import { product } from '../products';
import { ProductsService } from './../products.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [ ],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent {
  singleProduct!:product;
  productId:any;
  constructor(private _ProductsService:ProductsService,private _ActivatedRoute:ActivatedRoute){}

  ngOnInit(): void {
    //5at el id mn URL
    this.productId=this._ActivatedRoute.snapshot.params['pId']
  this._ProductsService.getspecificProduct(this.productId).subscribe({
    next:(res:any)=>{
      console.log(res);
      this.singleProduct=res.data;
      console.log(this.singleProduct)
    }
  })
    
  }

}
