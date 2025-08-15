import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule],
    template: `
    <div class="login-container">
      <div class="login-card">
        <div class="login-header">
          <h2>TubeWell में आपका स्वागत है</h2>
          <p>कृपया लॉगिन करें</p>
        </div>

        <!-- User Type Selection -->
        <div class="user-type-selection" *ngIf="!selectedUserType">
          <h3>आप कौन हैं?</h3>
          <div class="type-buttons">
            <button class="type-btn admin-btn" (click)="selectUserType('admin')">
              <div class="btn-icon">👨‍💼</div>
              <div class="btn-text">
                <strong>व्यवस्थापक (Admin)</strong>
                <small>सभी ग्राहकों को देखें और प्रबंधित करें</small>
              </div>
            </button>
            <button class="type-btn customer-btn" (click)="selectUserType('customer')">
              <div class="btn-icon">👤</div>
              <div class="btn-text">
                <strong>ग्राहक (Customer)</strong>
                <small>अपना हिसाब-किताब देखें</small>
              </div>
            </button>
          </div>
        </div>

        <!-- Login Form -->
        <div class="login-form-container" *ngIf="selectedUserType">
          <div class="user-type-header">
            <button class="back-btn" (click)="goBack()">← वापस</button>
            <h3>{{ selectedUserType === 'admin' ? 'व्यवस्थापक लॉगिन' : 'ग्राहक लॉगिन' }}</h3>
          </div>

          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label for="mobile">मोबाइल नंबर *</label>
              <input
                type="tel"
                id="mobile"
                formControlName="mobileNumber"
                class="form-control"
                placeholder="मोबाइल नंबर दर्ज करें"
                maxlength="10"
              >
              <div class="error-message" *ngIf="loginForm.get('mobileNumber')?.invalid && loginForm.get('mobileNumber')?.touched">
                वैध मोबाइल नंबर दर्ज करें
              </div>
            </div>

            <div class="form-group" *ngIf="selectedUserType === 'admin'">
              <label for="password">पासवर्ड *</label>
              <input
                type="password"
                id="password"
                formControlName="password"
                class="form-control"
                placeholder="पासवर्ड दर्ज करें"
              >
              <div class="error-message" *ngIf="loginForm.get('password')?.invalid && loginForm.get('password')?.touched">
                पासवर्ड आवश्यक है
              </div>
            </div>

            <div class="error-message" *ngIf="errorMessage">
              {{ errorMessage }}
            </div>

            <button
              type="submit"
              class="login-btn"
              [disabled]="loginForm.invalid || isLogging"
            >
              <span *ngIf="isLogging" class="loading-spinner"></span>
              {{ selectedUserType === 'admin' ? 'व्यवस्थापक लॉगिन' : 'ग्राहक लॉगिन' }}
            </button>
          </form>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .login-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
    }

    .login-card {
      background: white;
      border-radius: 15px;
      padding: 40px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
      width: 100%;
      max-width: 450px;
      animation: slideUp 0.5s ease-out;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .login-header {
      text-align: center;
      margin-bottom: 30px;
    }

    .login-header h2 {
      color: #333;
      margin: 0 0 10px 0;
      font-size: 24px;
    }

    .login-header p {
      color: #666;
      margin: 0;
    }

    .user-type-selection h3 {
      text-align: center;
      color: #333;
      margin-bottom: 20px;
    }

    .type-buttons {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .type-btn {
      display: flex;
      align-items: center;
      gap: 15px;
      padding: 20px;
      border: 2px solid #e9ecef;
      border-radius: 10px;
      background: white;
      cursor: pointer;
      transition: all 0.3s ease;
      text-align: left;
    }

    .type-btn:hover {
      border-color: #007bff;
      background: #f8f9fa;
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0, 123, 255, 0.2);
    }

    .admin-btn:hover {
      border-color: #28a745;
      box-shadow: 0 5px 15px rgba(40, 167, 69, 0.2);
    }

    .customer-btn:hover {
      border-color: #007bff;
      box-shadow: 0 5px 15px rgba(0, 123, 255, 0.2);
    }

    .btn-icon {
      font-size: 30px;
      width: 50px;
      height: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f8f9fa;
      border-radius: 50%;
    }

    .btn-text strong {
      display: block;
      color: #333;
      font-size: 16px;
      margin-bottom: 5px;
    }

    .btn-text small {
      color: #666;
      font-size: 14px;
    }

    .user-type-header {
      display: flex;
      align-items: center;
      gap: 15px;
      margin-bottom: 25px;
    }

    .back-btn {
      background: none;
      border: none;
      color: #007bff;
      cursor: pointer;
      font-size: 16px;
      padding: 5px;
    }

    .back-btn:hover {
      color: #0056b3;
    }

    .user-type-header h3 {
      margin: 0;
      color: #333;
      flex: 1;
      text-align: center;
    }

    .form-group {
      margin-bottom: 20px;
    }

    .form-group label {
      display: block;
      margin-bottom: 8px;
      color: #333;
      font-weight: 500;
    }

    .form-control {
      width: 100%;
      padding: 12px 15px;
      border: 2px solid #e9ecef;
      border-radius: 8px;
      font-size: 16px;
      transition: border-color 0.3s ease;
      box-sizing: border-box;
    }

    .form-control:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
    }

    .login-btn {
      width: 100%;
      padding: 15px;
      background: linear-gradient(135deg, #007bff, #0056b3);
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }

    .login-btn:hover:not(:disabled) {
      background: linear-gradient(135deg, #0056b3, #004085);
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0, 123, 255, 0.3);
    }

    .login-btn:disabled {
      opacity: 0.7;
      cursor: not-allowed;
      transform: none;
    }

    .error-message {
      color: #dc3545;
      font-size: 14px;
      margin-top: 5px;
    }

    .loading-spinner {
      width: 20px;
      height: 20px;
      border: 2px solid #ffffff;
      border-top: 2px solid transparent;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    @media (max-width: 768px) {
      .login-container {
        padding: 10px;
      }

      .login-card {
        padding: 25px;
      }

      .type-btn {
        padding: 15px;
      }

      .btn-icon {
        font-size: 24px;
        width: 40px;
        height: 40px;
      }

      .btn-text strong {
        font-size: 14px;
      }

      .btn-text small {
        font-size: 12px;
      }
    }
  `]
})
export class LoginComponent {
    selectedUserType: 'admin' | 'customer' | null = null;
    loginForm: FormGroup;
    isLogging = false;
    errorMessage = '';

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.loginForm = this.fb.group({
            mobileNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
            password: ['']
        });
    }

    selectUserType(type: 'admin' | 'customer'): void {
        this.selectedUserType = type;
        this.errorMessage = '';

        // Update form validators based on user type
        if (type === 'admin') {
            this.loginForm.get('password')?.setValidators([Validators.required]);
        } else {
            this.loginForm.get('password')?.clearValidators();
        }
        this.loginForm.get('password')?.updateValueAndValidity();
    }

    goBack(): void {
        this.selectedUserType = null;
        this.loginForm.reset();
        this.errorMessage = '';
    }

    onSubmit(): void {
        if (this.loginForm.valid && this.selectedUserType) {
            this.isLogging = true;
            this.errorMessage = '';

            const { mobileNumber, password } = this.loginForm.value;

            this.authService.login(mobileNumber, password, this.selectedUserType).subscribe({
                next: (result) => {
                    this.isLogging = false;
                    if (result.success) {
                        if (this.selectedUserType === 'admin') {
                            this.router.navigate(['/customers']);
                        } else {
                            this.router.navigate(['/customer-dashboard']);
                        }
                    } else {
                        this.errorMessage = result.message || 'लॉगिन में त्रुटि हुई';
                    }
                },
                error: (error) => {
                    this.isLogging = false;
                    this.errorMessage = 'लॉगिन में त्रुटि हुई';
                    console.error('Login error:', error);
                }
            });
        }
    }
}
