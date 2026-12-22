import { Routes } from '@angular/router';
import { AdminDashboardLayout } from './layout/admin-dashboard-layout';
import { ProductAdminPage } from './pages/product-admin-page/product-admin-page';
import { ProductsAdminPage } from './pages/products-admin-page/products-admin-page';
import { HomeAdminPage } from './pages/home-admin-page/home-admin-page';

const adminDashboardRoutes: Routes = [
  {
    path: '',
    component: AdminDashboardLayout,
    children: [
      {
        path: 'home',
        component: HomeAdminPage,
      },
      {
        path: 'products',
        component: ProductsAdminPage,
      },
      {
        path: 'product/:id',
        component: ProductAdminPage,
      },
      {
        path: '**',
        redirectTo: 'home',
      },
    ],
  },
];

export default adminDashboardRoutes;
