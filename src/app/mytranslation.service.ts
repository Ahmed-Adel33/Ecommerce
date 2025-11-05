import { Injectable } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

@Injectable({
  providedIn: 'root'
})
export class MytranslationService {
  chooseenlanguage: string = '';

  constructor(private translate: TranslateService) { 
    // ✅ الخطوة 1: استرجاع اللغة المحفوظة أو الإنجليزية كافتراضي
    this.chooseenlanguage = localStorage.getItem('lang') || 'en';

    // ✅ الخطوة 2: تحديد اللغة الافتراضية
    this.translate.setDefaultLang('en');

    // ✅ الخطوة 3: استخدام اللغة الحالية
    this.translate.use(this.chooseenlanguage);

    // ✅ الخطوة 4: تعديل الاتجاه
    this.changeDirection();
  }

  changeDirection() {
    if (this.chooseenlanguage === 'en') {
      document.documentElement.setAttribute('dir', 'ltr');
      document.documentElement.setAttribute('lang', 'en');
    } else {
      document.documentElement.setAttribute('dir', 'rtl');
      document.documentElement.setAttribute('lang', 'ar');
    }
  }

  changeLang(lang: string) {
    localStorage.setItem('lang', lang); // حفظ اللغة
    this.chooseenlanguage = lang; // ✅ حدّث المتغير الحالي
    this.translate.use(lang); // استخدام اللغة
    this.changeDirection(); // تعديل الاتجاه
  }
}
