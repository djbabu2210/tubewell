import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet, CommonModule],
    template: `
    <div class="app-container mobile-app">
      <header class="header mobile-header">
        <div class="container mobile-container">
          <h1 class="mobile-title">📱 TubeWell ग्राहक प्रबंधन सिस्टम</h1>
          <p class="mobile-subtitle">नलकूप ग्राहकों का पूरा हिसाब-किताब</p>
        </div>
      </header>
      
      <main class="main-content mobile-main">
        <router-outlet></router-outlet>
      </main>
      
      <footer class="footer mobile-footer">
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

    .header h1 {
      margin: 0;
      font-size: 28px;
      font-weight: bold;
      text-align: center;
    }

    .header p {
      margin: 5px 0 0 0;
      text-align: center;
      opacity: 0.9;
    }

    /* Mobile Header Styles */
    @media (max-width: 768px) {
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

    @media (max-width: 768px) {
      .header h1 {
        font-size: 22px;
      }
      
      .header p {
        font-size: 12px;
      }
    }
  `]
})
export class AppComponent {
    title = 'TubeWell ग्राहक प्रबंधन';

    fromTime: string;
    toTime: string;
    errorMessage: string;

    submitTimeEntry() {
        // Assume fromTime and toTime are Date objects or strings in 'HH:mm' format
        const from = this.fromTime; // e.g., '09:00'
        const to = this.toTime;     // e.g., '08:00'

        // Convert to minutes for comparison if needed
        const [fromH, fromM] = from.split(':').map(Number);
        const [toH, toM] = to.split(':').map(Number);
        const fromMinutes = fromH * 60 + fromM;
        const toMinutes = toH * 60 + toM;

        if (toMinutes <= fromMinutes) {
            this.errorMessage = "'To' time must be after 'From' time.";
            return;
        }

        // ...existing code to save the entry...
    }
}