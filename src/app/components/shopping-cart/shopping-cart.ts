import { Component, computed, effect, signal } from '@angular/core';


interface CartItem {
  id: number,
  name: string,
  price: number,
  quantity: number
}

@Component({
  selector: 'app-shopping-cart',
  imports: [],
  templateUrl: './shopping-cart.html',
  styleUrl: './shopping-cart.css',
})
export class ShoppingCart {

  cartItems = signal<CartItem[]>([
    { id: 1, name: "laptop", price: 3500, quantity: 2 },
    { id: 2, name: "mobile", price: 2500, quantity: 3 },
  ]);

  couponCode = signal<string>('');


  subTotal = computed(() => {
    return this.cartItems().reduce((sum, item) => sum + (item.price * item.quantity), 0)
  });

  discount = computed(() => {
    let totalDiscount = 0;

    // 1. subtotal jodi 100 er bashi hoi, tahole 10% discount dite hobe
    // 2. coupon code jodi 'SAVE10' use kore tahole 10 dollor discount dite hobe

    if (this.subTotal() > 100) {
      totalDiscount += this.subTotal() * 0.1;
    }

    if (this.couponCode().toUpperCase() === 'SAVE10') {
      totalDiscount += 10;
    }

    return totalDiscount;

  });

  tax = computed(() => {
    const taxableAmount = Math.max(0, this.subTotal() - this.discount());
    return taxableAmount * 0.05;
  })


  grandTotal = computed(() => {
    return Math.max(0, this.subTotal() - this.discount() + this.tax());
  })


  hasCouponApplied = computed(() => this.couponCode().toUpperCase() === 'SAVE10');



  constructor() {
    effect(() => {
      console.log(`Cart grand total updated to ${this.grandTotal()}`);

    })
  }

  increaseQty(id: number) {
    this.cartItems.update(items => items.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
  }

  decreaseQty(id: number) {
    this.cartItems.update(items =>
      items
        .map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
        .filter((item) => item.quantity > 0)
    )
  }

  applyCoupon(code: string) {
    this.couponCode.set(code.trim());
  }

}
