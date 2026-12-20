import {
  Component,
  ElementRef,
  HostListener,
  OnInit,
  ViewChild
} from '@angular/core';

import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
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
 
   // Illustrative laboratory data.
   labs: Lab[] = [
     {
       id: 1,
       name: 'Central Materials Lab',
       initials: 'CM',
       location: 'Hingna Industrial Estate, Nagpur',
       distance: 8.2,
       nabl: true,
       materials: [
         'Concrete',
         'Cement',
         'Aggregates',
         'Steel',
         'Bricks',
         'Bitumen'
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
         'Concrete',
         'Cement',
         'Aggregates',
         'Soil',
         'Steel',
         'Bricks'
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
 
   constructor(private router: Router) {}
 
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
         break;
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
 
     // Requires a matching /lab-details/:id route.
     this.router.navigate(['/lab-details', lab.id]);
   }
 
   // QUOTE FORM DEFAULT VALUES
 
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
     this.showComparison = false;
     this.quoteOpen = true;
 
     this.focusQuoteDialog();
   }
 
   // LIVE ESTIMATED COST
 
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
 
   // CONTINUE TO NEXT STEP
 
   nextQuoteStep(form: NgForm): void {
     if (form.invalid) {
       form.control.markAllAsTouched();
       return;
     }
 
     this.setQuoteStep(this.quoteStep + 1);
   }
 
   // BACK / NEXT STEP
 
   setQuoteStep(step: number): void {
     this.quoteStep = Math.max(1, Math.min(step, 3));
     this.focusQuoteDialog();
   }
 
   // COMPLETE DEMO
 
   completeQuote(): void {
     if (!this.selectedQuoteLab || this.quoteStep !== 3) {
       return;
     }
 
     // Frontend demo only: nothing is sent or saved.
     // Connect your backend API here for actual submissions.
     this.quoteCompleted = true;
 
     this.focusQuoteDialog();
   }
 
   // CLOSE POPUP
 
   closeQuote(): void {
     this.quoteOpen = false;
     this.quoteTrigger?.focus();
   }
 
   // FOCUS AFTER ANGULAR RENDERS THE POPUP
 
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
 
   // KEEP TAB NAVIGATION INSIDE QUOTE POPUP
 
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
         'button:not([disabled]), ' +
         'input:not([disabled]), ' +
         'select:not([disabled]), ' +
         'textarea:not([disabled]), ' +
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

   // Rating and review
showReviewModal = false;
selectedRating = 0;
reviewText = '';

// Final success popup
showFinalSuccess = false;

// Review data
submittedReview: any = null;
 }
