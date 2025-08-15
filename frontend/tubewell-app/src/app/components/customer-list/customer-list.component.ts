import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Customer } from '../../models/models';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="container">
      <div class="header-section">
        <h2>ग्राहक सूची</h2>
        <button class="btn btn-primary mobile-add-btn" (click)="showAddModal = true">
          ➕ नया ग्राहक जोड़ें
        </button>
      </div>

      <!-- Loading State -->
      <div class="loading-state" *ngIf="loading">
        <div class="loading-spinner"></div>
        <p>लोड हो रहा है...</p>
      </div>

      <!-- Customer Grid -->
      <div class="customer-grid mobile-responsive" *ngIf="customers.length > 0 && !loading; else noCustomers">
        <div class="customer-card mobile-card" *ngFor="let customer of customers" (click)="onCustomerCardClick(customer)">
          <div class="customer-header">
            <img 
              [src]="customer.image || 'assets/default-avatar.png'" 
              [alt]="customer.name"
              class="customer-image mobile-image"
              (error)="onImageError($event)"
            >
            <div class="customer-info">
              <div class="customer-name mobile-name">{{ customer.name }}</div>
              <div class="customer-mobile mobile-mobile">📱 {{ customer.mobileNumber }}</div>
            </div>
          </div>
          
          <div class="customer-stats mobile-stats">
            <div class="stat-item mobile-stat">
              <div class="stat-value">{{ formatHoursAndMinutes(customer.totalHours || 0) }}</div>
              <div class="stat-label">कुल घंटे</div>
            </div>
            <div class="stat-item mobile-stat">
              <div class="stat-value">₹{{ (customer.totalAmount || 0) | number:'1.2-2' }}</div>
              <div class="stat-label">कुल राशि</div>
            </div>
          </div>
          
          <div class="pending-balance mobile-balance" 
               [ngClass]="{'positive': (customer.pendingBalance || 0) <= 0}">
            बकाया: ₹{{ (customer.pendingBalance || 0) | number:'1.2-2' }}
          </div>
          
          <div class="action-buttons mobile-actions">
            <button class="btn btn-primary mobile-btn" (click)="viewCustomerDetails(customer.id!); $event.stopPropagation()">
              विवरण देखें
            </button>
            <button class="btn btn-warning mobile-btn" (click)="editCustomer(customer); $event.stopPropagation()">
              संपादित करें
            </button>
            <button class="btn btn-danger mobile-btn" (click)="deleteCustomer(customer.id!, customer.name); $event.stopPropagation()">
              हटाएं
            </button>
          </div>
        </div>
      </div>

      <ng-template #noCustomers>
        <div class="card text-center">
          <h3>कोई ग्राहक नहीं मिला</h3>
          <p>अपना पहला ग्राहक जोड़ने के लिए "नया ग्राहक जोड़ें" बटन पर क्लिक करें।</p>
        </div>
      </ng-template>

      <!-- Add/Edit Customer Modal -->
      <div class="modal mobile-modal" *ngIf="showAddModal" (click)="onModalBackdropClick($event)">
        <div class="modal-content mobile-modal-content">
          <div class="modal-header mobile-modal-header">
            <h3>{{ editingCustomer ? 'ग्राहक संपादित करें' : 'नया ग्राहक जोड़ें' }}</h3>
            <button class="close-btn mobile-close-btn" (click)="closeModal()">&times;</button>
          </div>
          
          <div class="modal-body mobile-modal-body">
            <form [formGroup]="customerForm" (ngSubmit)="saveCustomer()">
              <div class="form-group mobile-form-group">
                <label for="name">नाम *</label>
                <input 
                  type="text" 
                  id="name" 
                  formControlName="name" 
                  class="form-control mobile-input"
                  placeholder="ग्राहक का नाम दर्ज करें"
                  autocomplete="name"
                >
                <div class="error-message mobile-error" *ngIf="customerForm.get('name')?.invalid && customerForm.get('name')?.touched">
                  नाम आवश्यक है
                </div>
              </div>

              <div class="form-group mobile-form-group">
                <label for="mobile">मोबाइल नंबर *</label>
                <input 
                  type="tel" 
                  id="mobile" 
                  formControlName="mobileNumber" 
                  class="form-control mobile-input"
                  placeholder="मोबाइल नंबर दर्ज करें"
                  autocomplete="tel"
                >
                <div class="error-message mobile-error" *ngIf="customerForm.get('mobileNumber')?.invalid && customerForm.get('mobileNumber')?.touched">
                  वैध मोबाइल नंबर आवश्यक है
                </div>
              </div>

              <div class="form-group mobile-form-group">
                <label for="image">फोटो</label>
                <input 
                  type="file" 
                  id="image" 
                  (change)="onImageSelected($event)" 
                  class="form-control mobile-file-input"
                  accept="image/*"
                  capture="environment"
                >
                <small class="mobile-hint">JPG, PNG फाइलें समर्थित हैं</small>
              </div>

              <div class="form-group mobile-preview-group" *ngIf="imagePreview">
                <img 
                  [src]="imagePreview" 
                  alt="Preview" 
                  class="image-preview mobile-image-preview"
                >
              </div>

              <div class="modal-footer mobile-modal-footer">
                <button type="submit" class="btn btn-success mobile-save-btn" [disabled]="customerForm.invalid">
                  <span *ngIf="saving" class="loading-spinner"></span>
                  {{ editingCustomer ? 'अपडेट करें' : 'सेव करें' }}
                </button>
                <button type="button" class="btn btn-secondary mobile-cancel-btn" (click)="closeModal()">
                  रद्द करें
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .header-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
    }

    .header-section h2 {
      margin: 0;
      color: #333;
    }

    .action-buttons {
      display: flex;
      gap: 5px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .action-buttons .btn {
      flex: 1;
      min-width: 80px;
      font-size: 12px;
      padding: 8px 12px;
    }

    .text-center {
      text-align: center;
    }

    @media (max-width: 768px) {
      .header-section {
        flex-direction: column;
        gap: 15px;
        text-align: center;
      }
      
      .action-buttons {
        flex-direction: column;
      }
      
      .action-buttons .btn {
        width: 100%;
      }
    }
  `]
})
export class CustomerListComponent implements OnInit {
  customers: Customer[] = [];
  showAddModal = false;
  editingCustomer: Customer | null = null;
  customerForm: FormGroup;
  imagePreview: string | null = null;
  loading = false;
  saving = false;

  constructor(
    private apiService: ApiService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.customerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      mobileNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      image: ['']
    });
  }

  ngOnInit(): void {
    this.loadCustomers();
  }

  // Mobile-specific methods
  onCustomerCardClick(customer: Customer): void {
    // On mobile, tapping the card shows details
    if (this.isMobile()) {
      this.viewCustomerDetails(customer.id!);
    }
  }

  onModalBackdropClick(event: Event): void {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }

  isMobile(): boolean {
    return window.innerWidth <= 768;
  }

  loadCustomers(): void {
    this.loading = true;
    this.apiService.getCustomers().subscribe({
      next: (customers) => {
        this.customers = customers;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading customers:', error);
        alert('ग्राहक लोड करने में त्रुटि हुई');
      }
    });
  }

  viewCustomerDetails(customerId: number): void {
    this.router.navigate(['/customer', customerId]);
  }

  editCustomer(customer: Customer): void {
    this.editingCustomer = customer;
    this.customerForm.patchValue({
      name: customer.name,
      mobileNumber: customer.mobileNumber,
      image: customer.image || ''
    });
    this.imagePreview = customer.image || null;
    this.showAddModal = true;
  }

  deleteCustomer(customerId: number, customerName: string): void {
    if (confirm(`क्या आप वाकई ${customerName} को हटाना चाहते हैं?`)) {
      this.apiService.deleteCustomer(customerId).subscribe({
        next: () => {
          this.loadCustomers();
          alert('ग्राहक सफलतापूर्वक हटा दिया गया');
        },
        error: (error) => {
          console.error('Error deleting customer:', error);
          alert('ग्राहक हटाने में त्रुटि हुई');
        }
      });
    }
  }

  onImageSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        alert('फाइल का साइज 5MB से कम होना चाहिए');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.imagePreview = e.target.result;
        this.customerForm.patchValue({ image: e.target.result });
      };
      reader.readAsDataURL(file);
    }
  }

  saveCustomer(): void {
    if (this.customerForm.valid) {
      this.saving = true;
      const customerData = this.customerForm.value;

      if (this.editingCustomer) {
        // Update existing customer
        this.apiService.updateCustomer(this.editingCustomer.id!, customerData).subscribe({
          next: () => {
            this.loadCustomers();
            this.closeModal();
            this.showSuccessMessage('ग्राहक सफलतापूर्वक अपडेट हो गया');
            this.saving = false;
          },
          error: (error) => {
            console.error('Error updating customer:', error);
            this.showErrorMessage('ग्राहक अपडेट करने में त्रुटि हुई');
            this.saving = false;
          }
        });
      } else {
        // Create new customer
        this.apiService.createCustomer(customerData).subscribe({
          next: () => {
            this.loadCustomers();
            this.closeModal();
            this.showSuccessMessage('नया ग्राहक सफलतापूर्वक जोड़ा गया');
            this.saving = false;
          },
          error: (error) => {
            console.error('Error creating customer:', error);
            this.showErrorMessage('ग्राहक जोड़ने में त्रुटि हुई');
            this.saving = false;
          }
        });
      }
    }
  }

  showSuccessMessage(message: string): void {
    // For now using alert, can be replaced with toast notifications
    alert(message);
  }

  showErrorMessage(message: string): void {
    // For now using alert, can be replaced with toast notifications
    alert(message);
  }

  formatHoursAndMinutes(decimalHours: number): string {
    if (!decimalHours || decimalHours <= 0) return '0 Hrs 0 Minutes';

    const hours = Math.floor(decimalHours);
    const minutes = Math.round((decimalHours - hours) * 60);

    return `${hours} घंटा ${minutes} मिनट`;
  }

  closeModal(): void {
    this.showAddModal = false;
    this.editingCustomer = null;
    this.customerForm.reset();
    this.imagePreview = null;
  }

  onImageError(event: any): void {
    event.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iNDAiIGZpbGw9IiNFNUU3RUIiLz4KPGNpcmNsZSBjeD0iNDAiIGN5PSIzMiIgcj0iMTIiIGZpbGw9IiM5Q0E0QUYiLz4KPHBhdGggZD0iTTIwIDY4QzIwIDU2IDI4LjU0IDQ2IDQwIDQ2UzYwIDU2IDYwIDY4SDE2WiIgZmlsbD0iIzlDQTRBRiIvPgo8L3N2Zz4K';
  }
}
