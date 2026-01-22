import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  products: any[] = [];
  message: string = '';
  success: boolean = true;

  constructor(
    private productService: ProductService,
    private orderService: OrderService
  ) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (res: any[]) => {
        // Add quantity per product
        this.products = res.map(p => ({
          ...p,
          quantity: 1
        }));
      },
      error: () => this.message = 'Failed to load products'
    });
  }

  placeOrder(product: any) {
    this.orderService.placeOrder(product.id, product.quantity).subscribe({
      next: (res: any) => {
        this.message = res.message;
        this.success = true;
        this.loadProducts();
      },
      error: () => {
        this.message = 'Order failed';
        this.success = false;
      }
    });
  }
}

// export class ProductsComponent {
//   products: any[] = [];
//   quantity: number = 1;
//   message: string = '';
//   success: boolean = true;

//   constructor(
//     private productService: ProductService,
//     private orderService: OrderService
//   ) { }

//   ngOnInit(): void {
//     this.loadProducts();
//   }

//   loadProducts() {
//     this.productService.getProducts().subscribe({
//       next: (res) => this.products = res,
//       error: () => this.message = 'Failed to load products'
//     });
//   }

//   placeOrder(productId: number) {
//     this.orderService.placeOrder(productId, this.quantity).subscribe({
//       next: (res: any) => {
//         this.message = res.message;
//         this.success = true;
//         this.loadProducts();
//       },
//       error: () => {
//         this.message = 'Order failed';
//         this.success = false;
//       }
//     });
//   }
// }
