import { Component, computed, effect, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Variable } from './components/variable/variable';
import { FormsModule } from '@angular/forms';
import { ShoppingCart } from './components/shopping-cart/shopping-cart';

interface Product {
  id: number,
  name: string,
  price: number
}

@Component({
  selector: 'app-root',
  imports: [ShoppingCart],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

  // // ১. Writable Signals Like React useState
  // products = signal<Product[]>([
  //   { id: 1, name: 'Laptop', price: 1200 },
  //   { id: 2, name: 'Mouse', price: 25 },
  //   { id: 3, name: 'Keyboard', price: 75 }
  // ]);

  // cart = signal<Product[]>([]);
  // couponApplied = signal<boolean>(false);



  // // ২. Computed Signals like React useMemo
  // cartCount = computed(() => this.cart.length);

  // subTotal = computed(() => {
  //   return this.cart().reduce((sum, item) => sum + item.price, 0)
  // })

  // totalPrice = computed(() => {
  //   if (this.couponApplied()) {
  //     return this.subTotal() * 0.9;
  //   }
  //   return this.subTotal();
  // });



  // constructor() {
  //   // 3. Effect Like React useEffect
  //   effect(() => {
  //     console.log(`cart count ${this.cartCount()} have. and total price: ${this.totalPrice}`);

  //   })
  // }


  // // add to cart method 
  // addToCart(product: Product) {
  //   this.cart.update((currentCart) => [...currentCart, product]);
  // }

  // // remove from cart
  // removeFromCart(productId: number) {
  //   this.cart.update((curretCart) => curretCart.filter((item) => item.id !== productId))
  // }


  // // coupon toggle method ( use the .set for direct value change )
  // toggleCoupon() {
  //   this.couponApplied.set(!this.couponApplied());
  // }

  


}