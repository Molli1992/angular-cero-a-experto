import { ProductTable } from '@admin-dashboard/components/product-table/product-table';
import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ProductsService } from '@products/services/products-service';
import { PaginationService } from '@shared/components/pagination/paginationService';
import { Pagination } from '@shared/components/pagination/pagination';

@Component({
  selector: 'products-admin-page',
  imports: [ProductTable, Pagination],
  templateUrl: './products-admin-page.html',
})
export class ProductsAdminPage {
  productsService = inject(ProductsService);
  paginationService = inject(PaginationService);

  productsPerPage = signal(10);

  productsResource = rxResource({
    params: () => ({
      page: this.paginationService.currentPage(),
      limit: this.productsPerPage(),
    }),
    stream: ({ params }) => {
      return this.productsService.getProducts({
        limit: params.limit,
        offset: (params.page - 1) * params.limit,
      });
    },
  });
}
