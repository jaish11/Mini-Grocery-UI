import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = 'https://localhost:7119/api/Orders';

  constructor(private http: HttpClient) { }

  placeOrder(productId: number, quantity: number) {
    return this.http.post(this.apiUrl, {
      productId,
      quantity
    });
  }
}
