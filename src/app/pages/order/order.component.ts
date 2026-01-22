import { Component, EventEmitter, Output } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order',
  imports: [FormsModule, CommonModule],
  templateUrl: './order.component.html',
  styleUrl: './order.component.css',
  standalone: true
})
export class OrderComponent {
  quantity: number = 1;
  productId!: number;

  @Output() orderPlaced = new EventEmitter<void>();

  constructor(private orderService: OrderService) { }

  placeOrder() {
    this.orderService.placeOrder(this.productId, this.quantity)
      .subscribe(() => {
        this.orderPlaced.emit();
      });
  }
}
