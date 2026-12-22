import { ProductDetail } from '@admin-dashboard/components/product-detail/product-detail';
import { Component, effect, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsService } from '@products/services/products-service';
import { map } from 'rxjs';

@Component({
  selector: 'product-admin-page',
  imports: [ProductDetail],
  templateUrl: './product-admin-page.html',
})
export class ProductAdminPage {
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);
  productsService = inject(ProductsService);

  productId = toSignal(this.activatedRoute.params.pipe(map((params) => params['id'])));

  productResource = rxResource({
    params: () => ({ id: this.productId() }),
    stream: ({ params }) => this.productsService.getProductById(params.id),
  });

  redirectEffect = effect(() => {
    if (this.productResource.error()) {
      this.router.navigate(['/admin/products']);
    }
  });
}
