import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { Customer, TimeEntry, Payment } from '../../models/models';

@Component({
    selector: 'app-customer-dashboard',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="dashboard-container" *ngIf="customer">
      <!-- Header -->
      <div class="dashboard-header">
        <div class="customer-info">
          <img 
            [src]="customer.image || 'assets/default-avatar.png'" 
            [alt]="customer.name"
            class="customer-avatar"
            (error)="onImageError($event)"
          >
          <div class="customer-details">
            <h2>{{ customer.name }}</h2>
            <p>📱 {{ customer.mobileNumber }}</p>
          </div>
        </div>
        <button class="logout-btn" (click)="logout()">
          <span>लॉगआउट</span> 🚪
        </button>
      </div>

      <!-- Summary Cards -->
      <div class="summary-cards">
        <div class="summary-card hours-card">
          <div class="card-icon">⏰</div>
          <div class="card-content">
            <div class="card-value">{{ formatHoursAndMinutes(customer.totalHours || 0) }}</div>
            <div class="card-label">कुल काम का समय</div>
          </div>
        </div>
        
        <div class="summary-card amount-card">
          <div class="card-icon">💰</div>
          <div class="card-content">
            <div class="card-value">₹{{ (customer.totalAmount || 0) | number:'1.2-2' }}</div>
            <div class="card-label">कुल राशि</div>
          </div>
        </div>
        
        <div class="summary-card balance-card" [ngClass]="{'positive': (customer.pendingBalance || 0) <= 0}">
          <div class="card-icon">📊</div>
          <div class="card-content">
            <div class="card-value">₹{{ (customer.pendingBalance || 0) | number:'1.2-2' }}</div>
            <div class="card-label">बकाया राशि</div>
          </div>
        </div>
      </div>

      <!-- Time Entries Section -->
      <div class="section">
        <div class="section-header">
          <h3>⏱️ काम का रिकॉर्ड</h3>
        </div>
        
        <div class="time-entries" *ngIf="timeEntries.length > 0; else noTimeEntries">
          <div class="time-entry-card" *ngFor="let entry of timeEntries">
            <div class="entry-date">
              <div class="date-day">{{ formatDate(entry.date) }}</div>
            </div>
            <div class="entry-details">
              <div class="time-info">
                <span class="time-label">समय:</span>
                <span class="time-value">{{ entry.fromTime }} - {{ entry.toTime }}</span>
              </div>
              <div class="duration-info">
                <span class="duration-label">अवधि:</span>
                <span class="duration-value">{{ formatHoursAndMinutes(entry.hours || 0) }}</span>
              </div>
              <div class="amount-info">
                <span class="amount-label">राशि:</span>
                <span class="amount-value">₹{{ (entry.amount || 0) | number:'1.2-2' }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <ng-template #noTimeEntries>
          <div class="empty-state">
            <div class="empty-icon">📝</div>
            <p>अभी तक कोई काम का रिकॉर्ड नहीं है</p>
          </div>
        </ng-template>
      </div>

      <!-- Payments Section -->
      <div class="section">
        <div class="section-header">
          <h3>💳 भुगतान का रिकॉर्ड</h3>
        </div>
        
        <div class="payments" *ngIf="payments.length > 0; else noPayments">
          <div class="payment-card" *ngFor="let payment of payments">
            <div class="payment-date">
              <div class="date-day">{{ formatDate(payment.date) }}</div>
            </div>
            <div class="payment-details">
              <div class="payment-amount">
                <span class="payment-label">भुगतान:</span>
                <span class="payment-value">₹{{ (payment.amount || 0) | number:'1.2-2' }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <ng-template #noPayments>
          <div class="empty-state">
            <div class="empty-icon">💳</div>
            <p>अभी तक कोई भुगतान का रिकॉर्ड नहीं है</p>
          </div>
        </ng-template>
      </div>
    </div>

    <!-- Loading State -->
    <div class="loading-container" *ngIf="loading">
      <div class="loading-spinner"></div>
      <p>जानकारी लोड हो रही है...</p>
    </div>

    <!-- Error State -->
    <div class="error-container" *ngIf="!loading && !customer">
      <div class="error-icon">❌</div>
      <h3>ग्राहक की जानकारी नहीं मिली</h3>
      <p>आपका मोबाइल नंबर हमारे रिकॉर्ड में नहीं है।</p>
      <button class="retry-btn" (click)="logout()">वापस लॉगिन करें</button>
    </div>
  `,
    styles: [`
    .dashboard-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: white;
      padding: 20px;
      border-radius: 15px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
      margin-bottom: 20px;
    }

    .customer-info {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .customer-avatar {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid #007bff;
    }

    .customer-details h2 {
      margin: 0;
      color: #333;
      font-size: 20px;
    }

    .customer-details p {
      margin: 5px 0 0 0;
      color: #666;
      font-size: 14px;
    }

    .logout-btn {
      background: linear-gradient(135deg, #dc3545, #c82333);
      color: white;
      border: none;
      padding: 10px 15px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.3s ease;
    }

    .logout-btn:hover {
      background: linear-gradient(135deg, #c82333, #a71e2a);
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(220, 53, 69, 0.3);
    }

    .summary-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      margin-bottom: 30px;
    }

    .summary-card {
      background: white;
      padding: 20px;
      border-radius: 15px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
      display: flex;
      align-items: center;
      gap: 15px;
      transition: transform 0.3s ease;
    }

    .summary-card:hover {
      transform: translateY(-5px);
    }

    .hours-card {
      border-left: 5px solid #007bff;
    }

    .amount-card {
      border-left: 5px solid #28a745;
    }

    .balance-card {
      border-left: 5px solid #dc3545;
    }

    .balance-card.positive {
      border-left-color: #28a745;
    }

    .card-icon {
      font-size: 30px;
      width: 50px;
      height: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f8f9fa;
      border-radius: 50%;
    }

    .card-value {
      font-size: 18px;
      font-weight: bold;
      color: #333;
      margin-bottom: 5px;
    }

    .card-label {
      font-size: 14px;
      color: #666;
    }

    .section {
      background: white;
      border-radius: 15px;
      padding: 20px;
      margin-bottom: 20px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    }

    .section-header {
      border-bottom: 2px solid #f8f9fa;
      padding-bottom: 15px;
      margin-bottom: 20px;
    }

    .section-header h3 {
      margin: 0;
      color: #333;
      font-size: 18px;
    }

    .time-entry-card, .payment-card {
      display: flex;
      gap: 15px;
      padding: 15px;
      border: 1px solid #e9ecef;
      border-radius: 10px;
      margin-bottom: 10px;
      transition: all 0.3s ease;
    }

    .time-entry-card:hover, .payment-card:hover {
      background: #f8f9fa;
      border-color: #007bff;
      transform: translateX(5px);
    }

    .entry-date, .payment-date {
      min-width: 80px;
      text-align: center;
      background: #007bff;
      color: white;
      border-radius: 8px;
      padding: 10px;
      font-size: 12px;
      font-weight: bold;
    }

    .entry-details, .payment-details {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .time-info, .duration-info, .amount-info, .payment-amount {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .time-label, .duration-label, .amount-label, .payment-label {
      color: #666;
      font-size: 14px;
    }

    .time-value, .duration-value, .amount-value, .payment-value {
      color: #333;
      font-weight: 500;
      font-size: 14px;
    }

    .empty-state {
      text-align: center;
      padding: 40px 20px;
      color: #666;
    }

    .empty-icon {
      font-size: 48px;
      margin-bottom: 15px;
    }

    .loading-container, .error-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 60vh;
      text-align: center;
    }

    .loading-spinner {
      width: 40px;
      height: 40px;
      border: 4px solid #f3f3f3;
      border-top: 4px solid #007bff;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 20px;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .error-icon {
      font-size: 48px;
      margin-bottom: 15px;
    }

    .error-container h3 {
      color: #dc3545;
      margin-bottom: 10px;
    }

    .retry-btn {
      background: #007bff;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 8px;
      cursor: pointer;
      margin-top: 15px;
    }

    .retry-btn:hover {
      background: #0056b3;
    }

    @media (max-width: 768px) {
      .dashboard-container {
        padding: 10px;
      }

      .dashboard-header {
        flex-direction: column;
        gap: 15px;
        text-align: center;
      }

      .summary-cards {
        grid-template-columns: 1fr;
      }

      .summary-card {
        padding: 15px;
      }

      .time-entry-card, .payment-card {
        flex-direction: column;
        text-align: center;
      }

      .entry-date, .payment-date {
        min-width: auto;
        width: fit-content;
        margin: 0 auto;
      }
    }
  `]
})
export class CustomerDashboardComponent implements OnInit {
    customer: Customer | null = null;
    timeEntries: TimeEntry[] = [];
    payments: Payment[] = [];
    loading = true;

    constructor(
        private authService: AuthService,
        private apiService: ApiService,
        private router: Router
    ) { }

    ngOnInit(): void {
        const currentUser = this.authService.currentUserValue;
        if (currentUser && currentUser.type === 'customer') {
            this.loadCustomerData(currentUser.mobileNumber);
        } else {
            this.router.navigate(['/login']);
        }
    }

    loadCustomerData(mobileNumber: string): void {
        this.loading = true;

        // First, get all customers and find the one with matching mobile number
        this.apiService.getCustomers().subscribe({
            next: (customers) => {
                const foundCustomer = customers.find(c => c.mobileNumber === mobileNumber);
                if (foundCustomer) {
                    this.customer = foundCustomer;
                    this.loadTimeEntries(foundCustomer.id!);
                    this.loadPayments(foundCustomer.id!);
                } else {
                    this.loading = false;
                }
            },
            error: (error) => {
                console.error('Error loading customer data:', error);
                this.loading = false;
            }
        });
    }

    loadTimeEntries(customerId: number): void {
        this.apiService.getTimeEntries(customerId).subscribe({
            next: (entries) => {
                this.timeEntries = entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
                this.checkLoadingComplete();
            },
            error: (error) => {
                console.error('Error loading time entries:', error);
                this.checkLoadingComplete();
            }
        });
    }

    loadPayments(customerId: number): void {
        this.apiService.getPayments(customerId).subscribe({
            next: (payments) => {
                this.payments = payments.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
                this.checkLoadingComplete();
            },
            error: (error) => {
                console.error('Error loading payments:', error);
                this.checkLoadingComplete();
            }
        });
    }

    checkLoadingComplete(): void {
        // Check if both time entries and payments have been loaded
        if (this.timeEntries !== undefined && this.payments !== undefined) {
            this.loading = false;
        }
    }

    formatHoursAndMinutes(decimalHours: number): string {
        if (!decimalHours || decimalHours <= 0) return '0 घंटा 0 मिनट';

        const hours = Math.floor(decimalHours);
        const minutes = Math.round((decimalHours - hours) * 60);

        return `${hours} घंटा ${minutes} मिनट`;
    }

    formatDate(dateString: string): string {
        const date = new Date(dateString);
        const options: Intl.DateTimeFormatOptions = {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        };
        return date.toLocaleDateString('hi-IN', options);
    }

    logout(): void {
        this.authService.logout();
        this.router.navigate(['/login']);
    }

    onImageError(event: any): void {
        event.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iNDAiIGZpbGw9IiNFNUU3RUIiLz4KPGNpcmNsZSBjeD0iNDAiIGN5PSIzMiIgcj0iMTIiIGZpbGw9IiM5Q0E0QUYiLz4KPHBhdGggZD0iTTIwIDY4QzIwIDU2IDI4LjU0IDQ2IDQwIDQ2UzYwIDU2IDYwIDY4SDE2WiIgZmlsbD0iIzlDQTRBRiIvPgo8L3N2Zz4K';
    }
}
