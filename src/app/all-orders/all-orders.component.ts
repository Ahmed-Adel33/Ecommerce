import { Component, OnInit } from '@angular/core';
import { AuthService } from './../auth.service';
import { CartService } from './../cart.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-all-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './all-orders.component.html',
  styleUrls: ['./all-orders.component.scss']
})
export class AllOrdersComponent implements OnInit {
  orders: any[] = [];

  constructor(private authService: AuthService, private cartService: CartService) {}

  ngOnInit(): void {
    const userId = this.authService.getUserIdFromToken(); // ✅ نستدعي هنا بعد ما يتبني الكومبوننت

    if (userId) {
      this.cartService.getUserOrder(userId).subscribe({
        next: (res) => {
          this.orders = res;
          console.log('Orders:', res);
        },
        error: (err) => console.error('Error fetching orders:', err)
      });
    } else {
      console.warn('No user ID found in token');
    }
  }
}
