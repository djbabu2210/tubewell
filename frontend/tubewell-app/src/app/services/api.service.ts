import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer, TimeEntry, Payment } from '../models/models';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    private baseUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    // Customer APIs
    getCustomers(): Observable<Customer[]> {
        return this.http.get<Customer[]>(`${this.baseUrl}/customers`);
    }

    getCustomer(id: number): Observable<Customer> {
        return this.http.get<Customer>(`${this.baseUrl}/customers/${id}`);
    }

    createCustomer(customer: Customer): Observable<Customer> {
        return this.http.post<Customer>(`${this.baseUrl}/customers`, customer);
    }

    updateCustomer(id: number, customer: Customer): Observable<Customer> {
        return this.http.put<Customer>(`${this.baseUrl}/customers/${id}`, customer);
    }

    deleteCustomer(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/customers/${id}`);
    }

    // Time Entry APIs
    getTimeEntries(customerId: number): Observable<TimeEntry[]> {
        return this.http.get<TimeEntry[]>(`${this.baseUrl}/time-entries/customer/${customerId}`);
    }

    createTimeEntry(timeEntry: TimeEntry): Observable<TimeEntry> {
        return this.http.post<TimeEntry>(`${this.baseUrl}/time-entries`, timeEntry);
    }

    updateTimeEntry(id: number, timeEntry: TimeEntry): Observable<TimeEntry> {
        return this.http.put<TimeEntry>(`${this.baseUrl}/time-entries/${id}`, timeEntry);
    }

    deleteTimeEntry(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/time-entries/${id}`);
    }

    // Payment APIs
    getPayments(customerId: number): Observable<Payment[]> {
        return this.http.get<Payment[]>(`${this.baseUrl}/payments/customer/${customerId}`);
    }

    createPayment(payment: Payment): Observable<Payment> {
        return this.http.post<Payment>(`${this.baseUrl}/payments`, payment);
    }

    updatePayment(id: number, payment: Payment): Observable<Payment> {
        return this.http.put<Payment>(`${this.baseUrl}/payments/${id}`, payment);
    }

    deletePayment(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/payments/${id}`);
    }
}
