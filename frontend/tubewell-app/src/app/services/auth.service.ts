import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
    type: 'admin' | 'customer';
    mobileNumber: string;
    customerId?: number;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private currentUserSubject = new BehaviorSubject<User | null>(null);
    public currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

    // Admin credentials
    private readonly ADMIN_MOBILE = '9198617623';
    private readonly ADMIN_PASSWORD = 'Ramu@123';

    constructor() {
        // Check if user is already logged in
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUserSubject.next(JSON.parse(savedUser));
        }
    }

    login(mobileNumber: string, password?: string, userType?: 'admin' | 'customer'): Observable<{ success: boolean, user?: User, message?: string }> {
        return new Observable(observer => {
            // Admin login
            if (userType === 'admin') {
                if (mobileNumber === this.ADMIN_MOBILE && password === this.ADMIN_PASSWORD) {
                    const user: User = { type: 'admin', mobileNumber };
                    this.setCurrentUser(user);
                    observer.next({ success: true, user });
                } else {
                    observer.next({ success: false, message: 'गलत मोबाइल नंबर या पासवर्ड' });
                }
                observer.complete();
            }
            // Customer login - we'll integrate with API service
            else if (userType === 'customer') {
                // For now, we'll assume any 10-digit mobile number is valid
                // In a real scenario, this would check against the customer database
                if (mobileNumber && mobileNumber.length === 10 && /^[0-9]+$/.test(mobileNumber)) {
                    const user: User = { type: 'customer', mobileNumber };
                    this.setCurrentUser(user);
                    observer.next({ success: true, user });
                } else {
                    observer.next({ success: false, message: 'गलत मोबाइल नंबर' });
                }
                observer.complete();
            } else {
                observer.next({ success: false, message: 'कृपया लॉगिन का प्रकार चुनें' });
                observer.complete();
            }
        });
    }

    logout(): void {
        localStorage.removeItem('currentUser');
        this.currentUserSubject.next(null);
    }

    private setCurrentUser(user: User): void {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUserSubject.next(user);
    }

    get currentUserValue(): User | null {
        return this.currentUserSubject.value;
    }

    isLoggedIn(): boolean {
        return this.currentUserValue !== null;
    }

    isAdmin(): boolean {
        return this.currentUserValue?.type === 'admin';
    }

    isCustomer(): boolean {
        return this.currentUserValue?.type === 'customer';
    }
}
