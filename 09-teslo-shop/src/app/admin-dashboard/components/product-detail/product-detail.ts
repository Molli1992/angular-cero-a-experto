import { Component, input } from '@angular/core';
import { Gender, Product, Size } from '@products/interfaces/products-interface';
import { ProductCarousel } from '@products/components/product-carousel/product-carousel';

@Component({
  selector: 'product-detail',
  imports: [ProductCarousel],
  templateUrl: './product-detail.html',
})
export class ProductDetail {
  product = input.required<Product>();

  sizes: Size[] = Object.values(Size);
  genders: Gender[] = Object.values(Gender);
}
