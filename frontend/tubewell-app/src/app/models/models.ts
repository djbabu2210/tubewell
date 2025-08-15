export interface Customer {
    id?: number;
    name: string;
    mobileNumber: string;
    image?: string;
    pendingBalance?: number;
    totalHours?: number;
    totalAmount?: number;
}

export interface TimeEntry {
    id?: number;
    customerId: number;
    date: string;
    fromTime: string;
    toTime: string;
    hours?: number;
    amount?: number;
}

export interface Payment {
    id?: number;
    customerId: number;
    date: string;
    amount: number;
}
