
import {
  Component,
  ElementRef,
  HostListener,
  OnInit,
  ViewChild
} from '@angular/core';

import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

declare const Razorpay: any;

interface Lab {
  id: number;
  name: string;
  initials: string;
  location: string;
  distance: number;
  nabl: boolean;
  materials: string[];
  price: number;
  unit: string;
  tat: number;
  testName: string;
  pickup: boolean;
  priority: boolean;
}

interface QuoteFormData {
  testName: string;
  quantity: number;
  preferredDate: string;
  logistics: 'pickup' | 'dropoff';
  project: string;
  location: string;
  customerName: string;
  phone: string;
  email: string;
}

interface CreateOrderResponse {
  keyId: string;
  orderId: string;
  amount: number;
  currency?: string;
}

interface VerifyPaymentResponse {
  verified: boolean;
  paymentId?: string;
  message?: string;
}

@Component({
  selector: 'app-lab-results',
  templateUrl: './lab-results.component.html',
  styleUrls: ['./lab-results.component.scss']
})
export class LabResultsComponent implements OnInit {

  @ViewChild('quoteDialog')
  quoteDialog?: ElementRef<HTMLElement>;

  materials: string[] = [
    'Concrete',
    'Cement',
    'Aggregates',
    'Steel',
    'Soil',
    'Water',
    'Bricks',
    'Bitumen'
  ];

  selectedMaterial = '';
  selectedPrice = 'all';
  sortBy = 'recommended';

  nablOnly = false;
  pickupOnly = false;
  priorityOnly = false;

  compareIds: number[] = [];
  showComparison = false;

  quoteOpen = false;
  quoteCompleted = false;
  quoteStep = 1;

  selectedQuoteLab: Lab | null = null;
  private quoteTrigger: HTMLElement | null = null;

  quoteData: QuoteFormData = this.createQuoteData();

  // Razorpay payment state
  paymentLoading = false;
  paymentError = '';
  paymentSuccess = false;
  paymentId = '';
  paymentOrderId = '';

  private readonly paymentApiUrl = '/api/payments';

  // Illustrative laboratory data
  labs: Lab[] = [
    {
      id: 1,
      name: 'Central Materials Lab',
      initials: 'CM',
      location: 'Hingna Industrial Estate, Nagpur',
      distance: 8.2,
      nabl: true,
      materials: [
        'Concrete', 'Cement', 'Aggregates',
        'Steel', 'Bricks', 'Bitumen'
      ],
      price: 350,
      unit: 'cube',
      tat: 1,
      testName: 'Concrete cube compressive strength',
      pickup: true,
      priority: true
    },
    {
      id: 2,
      name: 'Orange City Geotechnics',
      initials: 'OG',
      location: 'Butibori, Nagpur',
      distance: 23.4,
      nabl: true,
      materials: ['Soil', 'Aggregates', 'Water'],
      price: 910,
      unit: 'sample',
      tat: 4,
      testName: 'Soil grain size analysis',
      pickup: true,
      priority: false
    },
    {
      id: 3,
      name: 'BuildSure Testing Centre',
      initials: 'BS',
      location: 'Wardha Road, Nagpur',
      distance: 5.6,
      nabl: true,
      materials: [
        'Concrete', 'Cement', 'Aggregates',
        'Soil', 'Steel', 'Bricks'
      ],
      price: 450,
      unit: 'cube',
      tat: 3,
      testName: 'Concrete cube compressive strength',
      pickup: true,
      priority: true
    },
    {
      id: 4,
      name: 'Deccan Geo & Materials',
      initials: 'DG',
      location: 'Besa Road, Nagpur',
      distance: 4.1,
      nabl: false,
      materials: ['Soil', 'Aggregates', 'Concrete', 'Bricks'],
      price: 730,
      unit: 'sample',
      tat: 2,
      testName: 'Soil grain size analysis',
      pickup: false,
      priority: false
    }
  ];

  filteredLabs: Lab[] = [];

  constructor(
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.applyFilters();
  }

  // FILTERS AND SORTING

  applyFilters(): void {
    let result = [...this.labs];

    if (this.selectedMaterial) {
      result = result.filter(lab =>
        lab.materials.includes(this.selectedMaterial)
      );
    }

    if (this.selectedPrice !== 'all') {
      const maximumPrice = Number(this.selectedPrice);
      result = result.filter(lab => lab.price < maximumPrice);
    }

    if (this.nablOnly) {
      result = result.filter(lab => lab.nabl);
    }

    if (this.pickupOnly) {
      result = result.filter(lab => lab.pickup);
    }

    if (this.priorityOnly) {
      result = result.filter(lab => lab.priority);
    }

    switch (this.sortBy) {
      case 'priceLow':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'priceHigh':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'tat':
        result.sort((a, b) => a.tat - b.tat);
        break;
      case 'distance':
        result.sort((a, b) => a.distance - b.distance);
        break;
      default:
        result.sort((a, b) => a.id - b.id);
    }

    this.filteredLabs = result;
  }

  resetFilters(): void {
    this.selectedMaterial = '';
    this.selectedPrice = 'all';
    this.sortBy = 'recommended';
    this.nablOnly = false;
    this.pickupOnly = false;
    this.priorityOnly = false;
    this.applyFilters();
  }

  // COMPARISON

  isCompared(id: number): boolean {
    return this.compareIds.includes(id);
  }

  toggleCompare(id: number): void {
    if (this.isCompared(id)) {
      this.compareIds = this.compareIds.filter(
        selectedId => selectedId !== id
      );
      return;
    }

    if (this.compareIds.length >= 3) {
      alert('You can compare a maximum of 3 laboratories.');
      return;
    }

    this.compareIds = [...this.compareIds, id];
  }

  get comparedLabs(): Lab[] {
    return this.labs.filter(lab => this.isCompared(lab.id));
  }

  clearCompare(): void {
    this.compareIds = [];
    this.showComparison = false;
  }

  // LAB DETAILS

  viewDetails(event: Event, lab: Lab): void {
    event.preventDefault();
    this.router.navigate(['/lab-details', lab.id]);
  }

  // QUOTE DEFAULT VALUES

  private createQuoteData(): QuoteFormData {
    return {
      testName: '',
      quantity: 1,
      preferredDate: '',
      logistics: 'dropoff',
      project: '',
      location: '',
      customerName: '',
      phone: '',
      email: ''
    };
  }

  // OPEN QUOTE POPUP

  requestQuote(lab: Lab): void {
    this.quoteTrigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    this.selectedQuoteLab = { ...lab };

    this.quoteData = {
      ...this.createQuoteData(),
      testName: lab.testName,
      logistics: lab.pickup ? 'pickup' : 'dropoff'
    };

    this.quoteStep = 1;
    this.quoteCompleted = false;

    this.paymentLoading = false;
    this.paymentError = '';
    this.paymentSuccess = false;
    this.paymentId = '';
    this.paymentOrderId = '';

    this.showComparison = false;
    this.quoteOpen = true;

    this.focusQuoteDialog();
  }

  // ESTIMATED COST

  get quoteTotal(): number {
    const quantity = Number(this.quoteData.quantity);
    const price = Number(this.selectedQuoteLab?.price ?? 0);

    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      !Number.isFinite(price)
    ) {
      return 0;
    }

    return quantity * price;
  }

  // NEXT STEP

  nextQuoteStep(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.setQuoteStep(this.quoteStep + 1);
  }

  // NAVIGATE STEPS

  setQuoteStep(step: number): void {
    if (this.paymentLoading || this.paymentSuccess) {
      return;
    }

    this.quoteStep = Math.max(1, Math.min(step, 4));
    this.paymentError = '';

    this.focusQuoteDialog();
  }

  // RAZORPAY PAYMENT

  payWithRazorpay(): void {
    if (
      !this.selectedQuoteLab ||
      this.quoteStep !== 4 ||
      this.paymentLoading ||
      this.paymentSuccess
    ) {
      return;
    }

    if (
      !Number.isInteger(Number(this.quoteData.quantity)) ||
      Number(this.quoteData.quantity) < 1 ||
      !this.quoteData.customerName ||
      !this.quoteData.phone ||
      !this.quoteData.location ||
      !this.quoteData.preferredDate
    ) {
      this.paymentError =
        'Please check your quote details before payment.';
      return;
    }

    if (typeof Razorpay === 'undefined') {
      this.paymentError =
        'Razorpay checkout could not load. Please refresh the page.';
      return;
    }

    this.paymentLoading = true;
    this.paymentError = '';

    // Amount is calculated and validated by the backend.
    this.http.post<CreateOrderResponse>(
      `${this.paymentApiUrl}/create-order`,
      {
        labId: this.selectedQuoteLab.id,
        quantity: Number(this.quoteData.quantity),
        testName: this.quoteData.testName,
        preferredDate: this.quoteData.preferredDate,
        logistics: this.quoteData.logistics,
        project: this.quoteData.project,
        location: this.quoteData.location,
        customerName: this.quoteData.customerName,
        phone: this.quoteData.phone,
        email: this.quoteData.email
      }
    ).subscribe({
      next: (order) => {
        this.paymentLoading = false;

        if (!order.keyId || !order.orderId || !order.amount) {
          this.paymentError =
            'Invalid payment order received from server.';
          return;
        }

        this.paymentOrderId = order.orderId;

        const options = {
          key: order.keyId,
          amount: order.amount,
          currency: order.currency || 'INR',
          name: 'PickNTest',
          description: this.quoteData.testName,
          order_id: order.orderId,

          prefill: {
            name: this.quoteData.customerName,
            contact: this.quoteData.phone,
            email: this.quoteData.email
          },

          notes: {
            labId: String(this.selectedQuoteLab?.id),
            customerName: this.quoteData.customerName
          },

          theme: {
            color: '#0f766e'
          },

          handler: (response: any) => {
            this.verifyPayment(response);
          },

          modal: {
            ondismiss: () => {
              if (!this.paymentSuccess) {
                this.paymentError =
                  'Payment window closed. You can try again.';
              }
            }
          }
        };

        try {
          const razorpay = new Razorpay(options);

          razorpay.on('payment.failed', (response: any) => {
            this.paymentError =
              response?.error?.description ||
              'Payment failed. Please try again.';
          });

          razorpay.open();
        } catch (error) {
          this.paymentError =
            'Unable to open Razorpay checkout.';
        }
      },

      error: (error) => {
        this.paymentLoading = false;
        this.paymentError =
          error?.error?.message ||
          'Unable to create payment order. Please try again.';
      }
    });
  }

  // VERIFY PAYMENT ON BACKEND

  private verifyPayment(response: any): void {
    this.paymentLoading = true;
    this.paymentError = '';

    this.http.post<VerifyPaymentResponse>(
      `${this.paymentApiUrl}/verify`,
      {
        razorpay_order_id: response.razorpay_order_id,
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_signature: response.razorpay_signature
      }
    ).subscribe({
      next: (result) => {
        this.paymentLoading = false;

        if (result.verified === true) {
          this.paymentSuccess = true;
          this.paymentId =
            result.paymentId || response.razorpay_payment_id;

          this.quoteCompleted = true;
          this.focusQuoteDialog();
        } else {
          this.paymentError =
            result.message || 'Payment verification failed.';
        }
      },

      error: (error) => {
        this.paymentLoading = false;
        this.paymentError =
          error?.error?.message ||
          'Payment verification failed. Please contact support.';
      }
    });
  }

  // CLOSE POPUP

  closeQuote(): void {
    if (this.paymentLoading) {
      return;
    }

    this.quoteOpen = false;
    this.quoteTrigger?.focus();
  }

  // FOCUS DIALOG

  private focusQuoteDialog(): void {
    setTimeout(() => {
      if (this.quoteOpen) {
        this.quoteDialog?.nativeElement.focus();
      }
    });
  }

  // ESCAPE KEY

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.quoteOpen) {
      this.closeQuote();
      return;
    }

    this.showComparison = false;
  }

  // KEYBOARD FOCUS TRAP

  onQuoteKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Tab') {
      return;
    }

    const dialog = this.quoteDialog?.nativeElement;

    if (!dialog) {
      return;
    }

    const controls = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), ' +
        'select:not([disabled]), textarea:not([disabled]), ' +
        '[tabindex="0"]'
      )
    );

    const first = controls[0];
    const last = controls[controls.length - 1];
    const active = document.activeElement;

    if (!first || !last) {
      event.preventDefault();
      dialog.focus();
      return;
    }

    if (
      event.shiftKey &&
      (active === first || active === dialog)
    ) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      (active === last || active === dialog)
    ) {
      event.preventDefault();
      first.focus();
    }
  }

  // RATING AND REVIEW

  showReviewModal = false;
  selectedRating = 0;
  reviewText = '';

  // FINAL SUCCESS POPUP

  showFinalSuccess = false;

  // REVIEW DATA

  submittedReview: any = null;
}
