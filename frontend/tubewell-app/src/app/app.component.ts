import { Component, OnInit } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, User } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  template: `
    <div class="app-container mobile-app">
      <header class="header mobile-header" *ngIf="currentUser">
        <div class="container mobile-container">
          <div class="header-content">
            <div class="header-left">
              <h1 class="mobile-title">📱 TubeWell ग्राहक प्रबंधन सिस्टम</h1>
              <p class="mobile-subtitle">नलकूप ग्राहकों का पूरा हिसाब-किताब</p>
            </div>
            <div class="header-right" *ngIf="currentUser?.type === 'admin'">
              <div class="admin-info">
                <span class="admin-label">व्यवस्थापक</span>
                <span class="admin-mobile">{{ currentUser.mobileNumber }}</span>
              </div>
              <button class="logout-btn" (click)="logout()">
                <span>लॉगआउट</span> 🚪
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <main class="main-content mobile-main">
        <router-outlet></router-outlet>
      </main>
      
      <footer class="footer mobile-footer" *ngIf="currentUser">
        <div class="container mobile-container">
          <p>&copy; 2025 TubeWell Management System</p>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .header {
      background: linear-gradient(135deg, #007bff, #0056b3);
      color: white;
      padding: 20px 0;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .header-left h1 {
      margin: 0;
      font-size: 28px;
      font-weight: bold;
    }

    .header-left p {
      margin: 5px 0 0 0;
      opacity: 0.9;
      font-size: 14px;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .admin-info {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
    }

    .admin-label {
      font-size: 12px;
      opacity: 0.8;
    }

    .admin-mobile {
      font-size: 14px;
      font-weight: 500;
    }

    .logout-btn {
      background: rgba(255, 255, 255, 0.2);
      color: white;
      border: 1px solid rgba(255, 255, 255, 0.3);
      padding: 8px 12px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .logout-btn:hover {
      background: rgba(255, 255, 255, 0.3);
      border-color: rgba(255, 255, 255, 0.5);
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* Mobile Header Styles */
    @media (max-width: 768px) {
      .header-content {
        flex-direction: column;
        gap: 15px;
        text-align: center;
      }

      .header-right {
        flex-direction: column;
        gap: 10px;
      }

      .admin-info {
        align-items: center;
      }

      .header-left h1 {
        font-size: 24px;
      }

      .mobile-header {
        padding: 15px 0;
        position: sticky;
        top: 0;
        z-index: 1000;
      }
      
      .mobile-title {
        font-size: 20px !important;
        line-height: 1.2;
        margin-bottom: 5px;
      }
      
      .mobile-subtitle {
        font-size: 14px;
        margin: 0;
      }
      
      .mobile-container {
        padding: 0 15px;
      }
    }

    @media (max-width: 480px) {
      .mobile-title {
        font-size: 18px !important;
      }
      
      .mobile-subtitle {
        font-size: 12px;
      }
    }

    .main-content {
      flex: 1;
      padding: 20px 0;
    }

    .footer {
      background-color: #333;
      color: white;
      text-align: center;
      padding: 15px 0;
    }

    .footer p {
      margin: 0;
      font-size: 14px;
    }
  `]
})
export class AppComponent implements OnInit {
  currentUser: User | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
