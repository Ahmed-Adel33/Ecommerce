import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { CartComponent } from './cart/cart.component';
import { BrandsComponent } from './brands/brands.component';
import { CategoriesComponent } from './categories/categories.component';
import { ProductsComponent } from './products/products.component';
import { NotfoundComponent } from './notfound/notfound.component';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { pathGuard } from './path.guard';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { ShippingAddressComponent } from './shipping-address/shipping-address.component';
import { ForgetpasswordComponent } from './forgetpassword/forgetpassword.component';
import { AllOrdersComponent } from './all-orders/all-orders.component';

export const routes: Routes = [
        {path:'',redirectTo:'/home',pathMatch:'full'},
        {path:'login',component:LoginComponent},
                {path:'forget',component:ForgetpasswordComponent},

            {path:'register',component:RegisterComponent},
    {path:'home',component:HomeComponent,canActivate:[pathGuard]},
        {path:'productDetails/:pId',component:ProductDetailsComponent,canActivate:[pathGuard]},
     {path:'cart',component:CartComponent,canActivate:[pathGuard]},
          {path:'allorders',component:AllOrdersComponent,canActivate:[pathGuard]},

          {path:'shipping/:cardId',component:ShippingAddressComponent,canActivate:[pathGuard]},

     {path:'brands',component:BrandsComponent,canActivate:[pathGuard]},
          {path:'allorders',component:AllOrdersComponent,canActivate:[pathGuard]},

    {path:'categories',component:CategoriesComponent,canActivate:[pathGuard]},
     {path:'products',component:ProductsComponent,canActivate:[pathGuard]},
          {path:'**',component:NotfoundComponent},



];
