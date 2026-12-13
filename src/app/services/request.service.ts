
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

// ==========================================
// 1. CUSTOMER TESTING REQUEST INTERFACE
// ==========================================

export interface TestingRequest {
  id: number;
  reference: string;
  type: string;
  title: string;
  testName: string;
  quantity: string;
  requiredDate: string;
  logistics: string;
  projectName: string;
  location: string;
  customerName: string;
  phone: string;
  email: string;
  status: string;
  createdAt: string;
}

// ==========================================
// 2. LABORATORY APPLICATION INTERFACE
// ==========================================

export interface LabApplication {
  id: number;
  reference: string;
  type: 'lab-application';
  title: string;
  labName: string;
  city: string;
  area: string;
  address: string;
  accreditation: string;
  certificate: string;
  pickup: string;
  capabilities: string[];
  contactName: string;
  mobile: string;
  email: string;
  status: string;
  createdAt: string;
}

// ==========================================
// 3. COMMON REQUEST TYPE
// ==========================================

export type AppRequest = TestingRequest | LabApplication;

// ==========================================
// 4. REQUEST SERVICE
// ==========================================

@Injectable({
  providedIn: 'root'
})
export class RequestService {

  private readonly storageKey = '9klab-demo-requests';

  private requestsSubject = new BehaviorSubject<AppRequest[]>(
    this.loadRequests()
  );

  // Observable for Navbar and My Requests
  requests$: Observable<AppRequest[]> =
    this.requestsSubject.asObservable();

  constructor() {}

  // ==========================================
  // GET ALL REQUESTS
  // ==========================================

  getRequests(): AppRequest[] {
    return this.requestsSubject.value;
  }

  // ==========================================
  // GET REQUEST COUNT
  // ==========================================

  getRequestCount(): number {
    return this.requestsSubject.value.length;
  }

  // ==========================================
  // ADD CUSTOMER OR LAB APPLICATION
  // ==========================================

  addRequest(request: AppRequest): void {

    const updatedRequests: AppRequest[] = [
      request,
      ...this.requestsSubject.value
    ];

    try {

      localStorage.setItem(
        this.storageKey,
        JSON.stringify(updatedRequests)
      );

      this.requestsSubject.next(updatedRequests);

    } catch (error) {

      console.error('Error saving request:', error);

      throw error;

    }
  }

  // ==========================================
  // DELETE REQUEST
  // ==========================================

  deleteRequest(reference: string): void {

    const updatedRequests = this.requestsSubject.value.filter(
      request => request.reference !== reference
    );

    try {

      localStorage.setItem(
        this.storageKey,
        JSON.stringify(updatedRequests)
      );

      this.requestsSubject.next(updatedRequests);

    } catch (error) {

      console.error('Error deleting request:', error);

      throw error;

    }
  }

  // ==========================================
  // CLEAR ALL REQUESTS
  // ==========================================

  clearRequests(): void {

    try {

      localStorage.removeItem(this.storageKey);

      this.requestsSubject.next([]);

    } catch (error) {

      console.error('Error clearing requests:', error);

      throw error;

    }
  }

  // ==========================================
  // LOAD REQUESTS FROM LOCAL STORAGE
  // ==========================================

  private loadRequests(): AppRequest[] {

    try {

      const savedRequests = localStorage.getItem(
        this.storageKey
      );

      if (!savedRequests) {
        return [];
      }

      const parsedRequests = JSON.parse(savedRequests);

      return Array.isArray(parsedRequests)
        ? parsedRequests as AppRequest[]
        : [];

    } catch (error) {

      console.error('Error loading requests:', error);

      return [];

    }
  }

//   readonly requests$ = this.requestsSubject.asObservable();

// getRequests(): DemoRequest[] {
//   return this.requestsSubject.value;
// }

clearDemoHistory(): void {
  localStorage.removeItem('9klab-demo-requests');
  this.requestsSubject.next([]);
}
}
