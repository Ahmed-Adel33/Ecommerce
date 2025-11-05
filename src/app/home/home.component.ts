import { CartService } from './../cart.service';
import { Category, product } from '../products';
import { ProductsService } from './../products.service';
import { Component, inject, PLATFORM_ID } from '@angular/core';
import { LoaderComponent } from "../loader/loader.component";
import { CategorySliderComponent } from "../category-slider/category-slider.component";
import { RouterLink } from "@angular/router";
import { ToastrService } from 'ngx-toastr';
import { CurrencyPipe } from '@angular/common';
import { OnsalePipe } from "../onsale.pipe";
import { FormsModule, ɵInternalFormsSharedModule } from "@angular/forms";
import { SearchPipe } from "../search.pipe";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule,SearchPipe, LoaderComponent, CategorySliderComponent, RouterLink, CurrencyPipe, OnsalePipe, ɵInternalFormsSharedModule, SearchPipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
constructor(private toastr: ToastrService,private  _ProductsService:ProductsService,private _CartService: CartService){}
 
allproducts:product[]=[];
  allcategories:Category[]=[];
  term:string=''

ngOnInit(): void {
  //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
  //Add 'implements OnInit' to the class.
  this._ProductsService.getAllProducts().subscribe({
    next:(res)=>{
      console.log(res)
      this.allproducts=res.data;
    },
    error:(err)=>{
      console.log(err)
    }
  })

   this._ProductsService.getAllCategories().subscribe({
    next:(res)=>{
      this.allcategories=res.data;
            console.log(this.allcategories)

    },
    error:(err)=>{
      console.log(err)
    }
  })
}

addToCart(id:string){
this._CartService.addProductToCart(id,localStorage.getItem('token')).subscribe({
  next:(res)=>{
    console.log(res)
    this.toastr.success(res.message);

  },error:(err)=>{
    this.toastr.error(err.error.message);
    
  }
})
}
}

/*
1-
aya makan
if typeof localstorage undifined

2-aferNextRender(()=>{})   run only constructor
aferRender(()=>{})   not recpmmended run after every changes

3-aya makan
constructor( @inject(PLATFORM_ID) private platemformID:object){
  
}

pipe function
bulit in pipe currencey

custom pipe
*/
