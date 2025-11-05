import { CommonModule } from '@angular/common';
import { AuthService } from './../auth.service';
import { ChangeDetectorRef, Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink,TranslateModule,CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  showLinks:boolean=false;
  dropdownOpen: { [key: string]: boolean } = {
    profile: false,
    products: false,
    mobileProducts: false
  };
  mobileMenuOpen: boolean = false;
  loggedUserName:string='';
  constructor(private translate:TranslateService,private _AuthService:AuthService,private router:Router,private cd: ChangeDetectorRef){

  }
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this._AuthService.islogin.subscribe((value)=>{

      this.showLinks=value;
            this.cd.detectChanges(); // ✅ يحل NG0100 تمامًا

    })
    this._AuthService.username.subscribe((value)=>{
      
this.loggedUserName=value;
      this.cd.detectChanges(); // ✅ نفس الفكرة هنا

    })
  }
  
  
  signout() {
    this._AuthService.logout();
    this.router.navigate(['/login']);
  }

 changeLang(lang:string){
this.translate.use(lang)
  } 
  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  toggleDropdown(name: string) {
    this.dropdownOpen[name] = !this.dropdownOpen[name];
  }
}
