import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Customer, TimeEntry, Payment } from '../../models/models';

@Component({
  selector: 'app-customer-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="container" *ngIf="customer">
      <!-- Customer Header -->
      <div class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
          <button class="btn btn-secondary" (click)="goBack()">
            ← वापस जाएं
          </button>
          <h2 style="margin: 0;">ग्राहक विवरण</h2>
        </div>
        
        <div style="display: grid; grid-template-columns: auto 1fr; gap: 20px; align-items: center;">
          <img 
            [src]="customer.image || 'assets/default-avatar.png'" 
            [alt]="customer.name"
            class="customer-image"
            style="width: 120px; height: 120px;"
            (error)="onImageError($event)"
          >
          
          <div>
            <h3 style="margin: 0 0 10px 0; color: #333;">{{ customer.name }}</h3>
            <p style="margin: 0 0 10px 0; color: #666;">📱 {{ customer.mobileNumber }}</p>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px; margin-top: 15px;">
              <div class="stat-card">
                <div class="stat-value">{{ formatHoursAndMinutes(customer.totalHours || 0) }}</div>
                <div class="stat-label">कुल घंटे</div>
              </div>
              <div class="stat-card">
                <div class="stat-value">₹{{ (customer.totalAmount || 0) | number:'1.2-2' }}</div>
                <div class="stat-label">कुल राशि</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" [style.color]="(customer.pendingBalance || 0) > 0 ? '#dc3545' : '#28a745'">
                  ₹{{ (customer.pendingBalance || 0) | number:'1.2-2' }}
                </div>
                <div class="stat-label">बकाया राशि</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="card">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
          <button class="btn btn-success" (click)="showTimeModal = true">
            ⏰ समय जोड़ें
          </button>
          <button class="btn btn-warning" (click)="showPaymentModal = true">
            💰 भुगतान जोड़ें
          </button>
        </div>
      </div>

      <!-- Time Entries -->
      <div class="card">
        <h3>समय रिकॉर्ड</h3>
        <div *ngIf="timeEntries.length > 0; else noTimeEntries">
          <div class="table-responsive">
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr style="background-color: #f8f9fa;">
                  <th style="padding: 12px; text-align: left; border: 1px solid #ddd;">दिनांक</th>
                  <th style="padding: 12px; text-align: left; border: 1px solid #ddd;">शुरुआत</th>
                  <th style="padding: 12px; text-align: left; border: 1px solid #ddd;">अंत</th>
                  <th style="padding: 12px; text-align: left; border: 1px solid #ddd;">घंटे</th>
                  <th style="padding: 12px; text-align: left; border: 1px solid #ddd;">राशि</th>
                  <th style="padding: 12px; text-align: left; border: 1px solid #ddd;">कार्य</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let entry of timeEntries">
                  <td style="padding: 12px; border: 1px solid #ddd;">{{ formatDate(entry.date) }}</td>
                  <td style="padding: 12px; border: 1px solid #ddd;">{{ entry.fromTime }}</td>
                  <td style="padding: 12px; border: 1px solid #ddd;">{{ entry.toTime }}</td>
                  <td style="padding: 12px; border: 1px solid #ddd;">{{ formatHoursAndMinutes(entry.hours || 0) }}</td>
                  <td style="padding: 12px; border: 1px solid #ddd;">₹{{ (entry.amount || 0) | number:'1.2-2' }}</td>
                  <td style="padding: 12px; border: 1px solid #ddd;">
                    <button class="btn btn-warning" style="font-size: 12px; padding: 5px 10px; margin-right: 5px;" (click)="editTimeEntry(entry)">
                      संपादित
                    </button>
                    <button class="btn btn-danger" style="font-size: 12px; padding: 5px 10px;" (click)="deleteTimeEntry(entry.id!, entry.date)">
                      हटाएं
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <ng-template #noTimeEntries>
          <p style="text-align: center; color: #666; margin: 20px 0;">कोई समय रिकॉर्ड नहीं मिला</p>
        </ng-template>
      </div>

      <!-- Payments -->
      <div class="card">
        <h3>भुगतान रिकॉर्ड</h3>
        <div *ngIf="payments.length > 0; else noPayments">
          <div class="table-responsive">
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr style="background-color: #f8f9fa;">
                  <th style="padding: 12px; text-align: left; border: 1px solid #ddd;">दिनांक</th>
                  <th style="padding: 12px; text-align: left; border: 1px solid #ddd;">राशि</th>
                  <th style="padding: 12px; text-align: left; border: 1px solid #ddd;">कार्य</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let payment of payments">
                  <td style="padding: 12px; border: 1px solid #ddd;">{{ formatDate(payment.date) }}</td>
                  <td style="padding: 12px; border: 1px solid #ddd; color: #28a745; font-weight: bold;">₹{{ (payment.amount || 0) | number:'1.2-2' }}</td>
                  <td style="padding: 12px; border: 1px solid #ddd;">
                    <button class="btn btn-warning" style="font-size: 12px; padding: 5px 10px; margin-right: 5px;" (click)="editPayment(payment)">
                      संपादित
                    </button>
                    <button class="btn btn-danger" style="font-size: 12px; padding: 5px 10px;" (click)="deletePayment(payment.id!, payment.date)">
                      हटाएं
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <ng-template #noPayments>
          <p style="text-align: center; color: #666; margin: 20px 0;">कोई भुगतान रिकॉर्ड नहीं मिला</p>
        </ng-template>
      </div>

      <!-- Time Entry Modal -->
      <div class="modal" *ngIf="showTimeModal">
        <div class="modal-content">
          <div class="modal-header">
            <h3>{{ editingTimeEntry ? 'समय संपादित करें' : 'समय जोड़ें' }}</h3>
            <button class="close-btn" (click)="closeTimeModal()">&times;</button>
          </div>
          
          <form [formGroup]="timeForm" (ngSubmit)="saveTimeEntry()">
            <div class="form-group">
              <label for="date">दिनांक *</label>
              <input 
                type="date" 
                id="date" 
                formControlName="date" 
                class="form-control"
              >
            </div>

            <div class="form-group">
              <label for="fromTime">शुरुआत का समय *</label>
              <input 
                type="time" 
                id="fromTime" 
                formControlName="fromTime" 
                class="form-control"
              >
            </div>

            <div class="form-group">
              <label for="toTime">अंत का समय *</label>
              <input 
                type="time" 
                id="toTime" 
                formControlName="toTime" 
                class="form-control"
              >
            </div>

            <div class="form-group" *ngIf="calculatedHours > 0">
              <p><strong>कुल घंटे:</strong> {{ formatHoursAndMinutes(calculatedHours) }}</p>
              <p><strong>राशि:</strong> ₹{{ (calculatedHours * 40) | number:'1.2-2' }} (₹40 प्रति घंटा)</p>
            </div>

            <div class="form-group">
              <button type="submit" class="btn btn-success" [disabled]="timeForm.invalid">
                {{ editingTimeEntry ? 'अपडेट करें' : 'सेव करें' }}
              </button>
              <button type="button" class="btn btn-secondary" (click)="closeTimeModal()">
                रद्द करें
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Payment Modal -->
      <div class="modal" *ngIf="showPaymentModal">
        <div class="modal-content">
          <div class="modal-header">
            <h3>{{ editingPayment ? 'भुगतान संपादित करें' : 'भुगतान जोड़ें' }}</h3>
            <button class="close-btn" (click)="closePaymentModal()">&times;</button>
          </div>
          
          <form [formGroup]="paymentForm" (ngSubmit)="savePayment()">
            <div class="form-group">
              <label for="paymentDate">दिनांक</label>
              <input 
                type="date" 
                id="paymentDate" 
                formControlName="date" 
                class="form-control"
              >
              <small>खाली छोड़ने पर आज की तारीख लगेगी</small>
            </div>

            <div class="form-group">
              <label for="amount">राशि *</label>
              <input 
                type="number" 
                id="amount" 
                formControlName="amount" 
                class="form-control"
                placeholder="भुगतान राशि दर्ज करें"
                min="0"
                step="0.01"
              >
            </div>

            <div class="form-group">
              <p><strong>वर्तमान बकाया:</strong> ₹{{ (customer.pendingBalance || 0) | number:'1.2-2' }}</p>
            </div>

            <div class="form-group">
              <button type="submit" class="btn btn-success" [disabled]="paymentForm.invalid">
                {{ editingPayment ? 'अपडेट करें' : 'सेव करें' }}
              </button>
              <button type="button" class="btn btn-secondary" (click)="closePaymentModal()">
                रद्द करें
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <div *ngIf="!customer" class="container">
      <div class="card text-center">
        <h3>लोड हो रहा है...</h3>
      </div>
    </div>
  `,
  styles: [`
    .stat-card {
      background-color: #f8f9fa;
      padding: 15px;
      border-radius: 8px;
      text-align: center;
      border: 1px solid #e9ecef;
    }

    .stat-value {
      font-size: 24px;
      font-weight: bold;
      color: #007bff;
      margin-bottom: 5px;
    }

    .stat-label {
      font-size: 14px;
      color: #666;
    }

    .table-responsive {
      overflow-x: auto;
    }

    table th {
      background-color: #f8f9fa !important;
      font-weight: bold;
    }

    table tr:nth-child(even) {
      background-color: #f8f9fa;
    }

    .text-center {
      text-align: center;
    }

    @media (max-width: 768px) {
      .customer-image {
        width: 80px !important;
        height: 80px !important;
      }
      
      table {
        font-size: 12px;
      }
      
      table th, table td {
        padding: 8px !important;
      }
    }
  `]
})
export class CustomerDetailComponent implements OnInit {
  customer: Customer | null = null;
  timeEntries: TimeEntry[] = [];
  payments: Payment[] = [];

  showTimeModal = false;
  showPaymentModal = false;

  editingTimeEntry: TimeEntry | null = null;
  editingPayment: Payment | null = null;

  timeForm: FormGroup;
  paymentForm: FormGroup;

  calculatedHours = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private apiService: ApiService,
    private fb: FormBuilder
  ) {
    this.timeForm = this.fb.group({
      date: [this.getTodayDate(), Validators.required],
      fromTime: ['', Validators.required],
      toTime: ['', Validators.required]
    });

    this.paymentForm = this.fb.group({
      date: [this.getTodayDate()],
      amount: ['', [Validators.required, Validators.min(0)]]
    });

    // Watch for time changes to calculate hours
    this.timeForm.valueChanges.subscribe(() => {
      this.calculateHours();
    });
  }

  ngOnInit(): void {
    const customerId = Number(this.route.snapshot.paramMap.get('id'));
    if (customerId) {
      this.loadCustomerDetails(customerId);
      this.loadTimeEntries(customerId);
      this.loadPayments(customerId);
    }
  }

  loadCustomerDetails(customerId: number): void {
    this.apiService.getCustomer(customerId).subscribe({
      next: (customer) => {
        this.customer = customer;
      },
      error: (error: any) => {
        console.error('Error loading customer:', error);
        alert('ग्राहक विवरण लोड करने में त्रुटि हुई');
        this.goBack();
      }
    });
  }

  loadTimeEntries(customerId: number): void {
    this.apiService.getTimeEntries(customerId).subscribe({
      next: (entries) => {
        this.timeEntries = entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      },
      error: (error: any) => {
        console.error('Error loading time entries:', error);
      }
    });
  }

  loadPayments(customerId: number): void {
    this.apiService.getPayments(customerId).subscribe({
      next: (payments) => {
        this.payments = payments.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      },
      error: (error: any) => {
        console.error('Error loading payments:', error);
      }
    });
  }

  calculateHours(): void {
    const fromTime = this.timeForm.get('fromTime')?.value;
    const toTime = this.timeForm.get('toTime')?.value;

    if (fromTime && toTime) {
      const from = new Date(`2000-01-01T${fromTime}`);
      const to = new Date(`2000-01-01T${toTime}`);

      if (to > from) {
        const diffMs = to.getTime() - from.getTime();
        this.calculatedHours = diffMs / (1000 * 60 * 60); // Convert to hours
      } else {
        this.calculatedHours = 0;
      }
    } else {
      this.calculatedHours = 0;
    }
  }

  formatHoursAndMinutes(decimalHours: number): string {
    if (!decimalHours || decimalHours <= 0) return '0 घंटा 0 मिनट';

    const hours = Math.floor(decimalHours);
    const minutes = Math.round((decimalHours - hours) * 60);

    return `${hours} घंटा ${minutes} मिनट`;
  } saveTimeEntry(): void {
    if (this.timeForm.valid && this.customer) {
      const timeEntry: TimeEntry = {
        customerId: this.customer.id!,
        date: this.timeForm.get('date')?.value,
        fromTime: this.timeForm.get('fromTime')?.value,
        toTime: this.timeForm.get('toTime')?.value
      };

      if (this.editingTimeEntry) {
        // Update existing time entry
        timeEntry.id = this.editingTimeEntry.id;
        this.apiService.updateTimeEntry(this.editingTimeEntry.id!, timeEntry).subscribe({
          next: () => {
            this.loadCustomerDetails(this.customer!.id!);
            this.loadTimeEntries(this.customer!.id!);
            this.closeTimeModal();
            alert('समय एंट्री सफलतापूर्वक अपडेट हो गई');
          },
          error: (error: any) => {
            console.error('Error updating time entry:', error);
            alert('समय एंट्री अपडेट करने में त्रुटि हुई');
          }
        });
      } else {
        // Create new time entry
        this.apiService.createTimeEntry(timeEntry).subscribe({
          next: () => {
            this.loadCustomerDetails(this.customer!.id!);
            this.loadTimeEntries(this.customer!.id!);
            this.closeTimeModal();
            alert('समय एंट्री सफलतापूर्वक जोड़ी गई');
          },
          error: (error: any) => {
            console.error('Error creating time entry:', error);
            alert('समय एंट्री जोड़ने में त्रुटि हुई');
          }
        });
      }
    }
  }

  savePayment(): void {
    if (this.paymentForm.valid && this.customer) {
      const payment: Payment = {
        customerId: this.customer.id!,
        date: this.paymentForm.get('date')?.value || this.getTodayDate(),
        amount: this.paymentForm.get('amount')?.value
      };

      if (this.editingPayment) {
        // Update existing payment
        payment.id = this.editingPayment.id;
        this.apiService.updatePayment(this.editingPayment.id!, payment).subscribe({
          next: () => {
            this.loadCustomerDetails(this.customer!.id!);
            this.loadPayments(this.customer!.id!);
            this.closePaymentModal();
            alert('भुगतान सफलतापूर्वक अपडेट हो गया');
          },
          error: (error: any) => {
            console.error('Error updating payment:', error);
            alert('भुगतान अपडेट करने में त्रुटि हुई');
          }
        });
      } else {
        // Create new payment
        this.apiService.createPayment(payment).subscribe({
          next: () => {
            this.loadCustomerDetails(this.customer!.id!);
            this.loadPayments(this.customer!.id!);
            this.closePaymentModal();
            alert('भुगतान सफलतापूर्वक जोड़ा गया');
          },
          error: (error: any) => {
            console.error('Error creating payment:', error);
            alert('भुगतान जोड़ने में त्रुटि हुई');
          }
        });
      }
    }
  }

  editTimeEntry(timeEntry: TimeEntry): void {
    this.editingTimeEntry = timeEntry;
    this.timeForm.patchValue({
      date: timeEntry.date,
      fromTime: timeEntry.fromTime,
      toTime: timeEntry.toTime
    });
    this.calculateHours();
    this.showTimeModal = true;
  }

  editPayment(payment: Payment): void {
    this.editingPayment = payment;
    this.paymentForm.patchValue({
      date: payment.date,
      amount: payment.amount
    });
    this.showPaymentModal = true;
  }

  deleteTimeEntry(entryId: number, date: string): void {
    if (confirm(`क्या आप ${this.formatDate(date)} की समय एंट्री हटाना चाहते हैं?`)) {
      this.apiService.deleteTimeEntry(entryId).subscribe({
        next: () => {
          this.loadCustomerDetails(this.customer!.id!);
          this.loadTimeEntries(this.customer!.id!);
          alert('समय एंट्री सफलतापूर्वक हटा दी गई');
        },
        error: (error: any) => {
          console.error('Error deleting time entry:', error);
          alert('समय एंट्री हटाने में त्रुटि हुई');
        }
      });
    }
  }

  deletePayment(paymentId: number, date: string): void {
    if (confirm(`क्या आप ${this.formatDate(date)} का भुगतान रिकॉर्ड हटाना चाहते हैं?`)) {
      this.apiService.deletePayment(paymentId).subscribe({
        next: () => {
          this.loadCustomerDetails(this.customer!.id!);
          this.loadPayments(this.customer!.id!);
          alert('भुगतान रिकॉर्ड सफलतापूर्वक हटा दिया गया');
        },
        error: (error: any) => {
          console.error('Error deleting payment:', error);
          alert('भुगतान रिकॉर्ड हटाने में त्रुटि हुई');
        }
      });
    }
  }

  closeTimeModal(): void {
    this.showTimeModal = false;
    this.editingTimeEntry = null;
    this.timeForm.reset();
    this.timeForm.patchValue({ date: this.getTodayDate() });
    this.calculatedHours = 0;
  }

  closePaymentModal(): void {
    this.showPaymentModal = false;
    this.editingPayment = null;
    this.paymentForm.reset();
    this.paymentForm.patchValue({ date: this.getTodayDate() });
  }

  goBack(): void {
    this.router.navigate(['/customers']);
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('hi-IN');
  }

  getTodayDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }

  onImageError(event: any): void {
    event.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEyMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxjaXJjbGUgY3g9IjYwIiBjeT0iNjAiIHI9IjYwIiBmaWxsPSIjRTVFN0VCIi8+CjxjaXJjbGUgY3g9IjYwIiBjeT0iNDgiIHI9IjE4IiBmaWxsPSIjOUNBNEFGIi8+CjxwYXRoIGQ9Ik0zMCAxMDJDMzAgODQgNDIuODEgNjkgNjAgNjlTOTAgODQgOTAgMTAySDE2WiIgZmlsbD0iIzlDQTRBRiIvPgo8L3N2Zz4K';
  }
}
