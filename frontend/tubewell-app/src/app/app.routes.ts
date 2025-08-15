import { Routes } from '@angular/router';
import { CustomerListComponent } from './components/customer-list/customer-list.component';
import { CustomerDetailComponent } from './components/customer-detail/customer-detail.component';
import { LoginComponent } from './components/login/login.component';
import { CustomerDashboardComponent } from './components/customer-dashboard/customer-dashboard.component';
import { AdminGuard, CustomerGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'customers', component: CustomerListComponent, canActivate: [AdminGuard] },
    { path: 'customer/:id', component: CustomerDetailComponent, canActivate: [AdminGuard] },
    { path: 'customer-dashboard', component: CustomerDashboardComponent, canActivate: [CustomerGuard] }
];
