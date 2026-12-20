
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';

import {
  RequestService,
  AppRequest,
  TestingRequest,
  LabApplication
} from '../../services/request.service';

// =====================================
// RATING INTERFACE
// =====================================

interface AppRating {
  requestId: string;
  laboratory: string;
  rating: number;
  feedback: string;
  createdAt: string;
}

@Component({
  selector: 'app-my-requestss',
  templateUrl: './my-requestss.component.html',
  styleUrls: ['./my-requestss.component.scss']
})

export class MyRequestssComponent implements OnInit, OnDestroy {

// =====================================
// SEARCH, FILTER AND SORT
// =====================================

searchTerm = '';

selectedFilter: 'all' | 'quote' | 'lab' = 'all';

sortOrder: 'newest' | 'oldest' = 'newest';

// Total laboratory applications
get labApplicationCount(): number {
  return this.requests.filter(
    request => request.type === 'lab-application'
  ).length;
}

// Total quote requests
get quoteRequestCount(): number {
  return this.requests.filter(
    request => request.type !== 'lab-application'
  ).length;
}

// Number of saved ratings
get ratingsCount(): number {
  return this.getRatings().length;
}

// Filtered and sorted requests
get filteredRequests(): AppRequest[] {

  const search = this.searchTerm.trim().toLowerCase();

  let result = [...this.requests];

  // Filter by request type
  if (this.selectedFilter === 'lab') {
    result = result.filter(
      request => request.type === 'lab-application'
    );
  }

  if (this.selectedFilter === 'quote') {
    result = result.filter(
      request => request.type !== 'lab-application'
    );
  }

  // Search by reference, title, lab name or city
  if (search) {
    result = result.filter(request => {

      const searchableText = [
        request.reference,
        request.title,
        this.getRequestLabName(request),
        this.getRequestCity(request)
      ].join(' ').toLowerCase();

      return searchableText.includes(search);
    });
  }

  // Sort by date
  result.sort((a, b) => {

    const dateA = new Date(a.createdAt).getTime() || 0;
    const dateB = new Date(b.createdAt).getTime() || 0;

    return this.sortOrder === 'newest'
      ? dateB - dateA
      : dateA - dateB;
  });

  return result;
}

// Reset filters
resetFilters(): void {
  this.searchTerm = '';
  this.selectedFilter = 'all';
  this.sortOrder = 'newest';
}

  // =====================================
  // REQUEST VARIABLES
  // =====================================

  requests: AppRequest[] = [];

  storageMessage = '';

  showClearModal = false;

  private requestSubscription?: Subscription;

  // =====================================
  // RATING VARIABLES
  // =====================================

  showRatingModal = false;

  selectedRequest: AppRequest | null = null;

  selectedRating = 0;

  hoverRating = 0;

  feedback = '';

  ratingSubmitted = false;

  isEditingRating = false;

  stars: number[] = [1, 2, 3, 4, 5];

  ratingText: { [key: number]: string } = {
    1: 'Poor',
    2: 'Fair',
    3: 'Good',
    4: 'Very Good',
    5: 'Excellent!'
  };

  private readonly ratingsStorageKey = 'PickNTestRatings';

  // =====================================
  // CONSTRUCTOR
  // =====================================

  constructor(
    private requestService: RequestService
  ) {}

  // =====================================
  // COMPONENT INITIALIZATION
  // =====================================

  ngOnInit(): void {
    this.loadRequests();
  }

  // =====================================
  // LOAD REQUESTS
  // =====================================

  loadRequests(): void {

    this.requestSubscription = this.requestService.requests$
      .subscribe({

        next: (data: AppRequest[]) => {

          this.requests = data || [];

          this.storageMessage = '';

        },

        error: (error: any) => {

          console.error('Unable to load requests:', error);

          this.storageMessage = 'Unable to load app requests.';

          this.requests = [];

        }

      });

  }

  // =====================================
  // TRACK REQUEST
  // =====================================

  trackByRequest(index: number, request: AppRequest): string {
    return request.reference;
  }

  // =====================================
  // GET LABORATORY NAME
  // =====================================

  getRequestLabName(request: AppRequest): string {

    if (request.type === 'lab-application') {

      return (request as LabApplication).labName || 'Not selected';

    }

    return 'Not selected';

  }

  // =====================================
  // GET CITY / LOCATION
  // =====================================

  getRequestCity(request: AppRequest): string {

    if (request.type === 'lab-application') {

      return (request as LabApplication).city || 'Not specified';

    }

    return (request as TestingRequest).location || 'Not specified';

  }

  // =====================================
  // OPEN RATING MODAL
  // =====================================

  openRatingModal(request: AppRequest): void {

    this.selectedRequest = request;

    const existingRating = this.getSavedRating(request);

    this.selectedRating = existingRating
      ? existingRating.rating
      : 0;

    this.hoverRating = 0;

    this.feedback = existingRating
      ? existingRating.feedback
      : '';

    this.ratingSubmitted = false;

    this.isEditingRating = !!existingRating;

    this.showRatingModal = true;

  }

  // =====================================
  // SELECT STAR RATING
  // =====================================

  selectRating(rating: number): void {

    if (rating < 1 || rating > 5) {
      return;
    }

    this.selectedRating = rating;

    this.hoverRating = 0;

  }

  // =====================================
  // STAR HOVER PREVIEW
  // =====================================

  setHoverRating(rating: number): void {

    this.hoverRating = rating;

  }

  // =====================================
  // CLEAR STAR HOVER
  // =====================================

  clearHoverRating(): void {

    this.hoverRating = 0;

  }

  // =====================================
  // DYNAMIC RATING TEXT
  // =====================================

  getRatingText(): string {

    const rating = this.hoverRating || this.selectedRating;

    return this.ratingText[rating] || 'Select your rating';

  }

  // =====================================
  // CHECK ACTIVE STAR
  // =====================================

  isStarActive(star: number): boolean {

    return star <= (this.hoverRating || this.selectedRating);

  }

  // =====================================
  // GET ALL SAVED RATINGS
  // =====================================

  getRatings(): AppRating[] {

    try {

      const savedRatings = localStorage.getItem(
        this.ratingsStorageKey
      );

      if (!savedRatings) {
        return [];
      }

      const parsedRatings: unknown = JSON.parse(savedRatings);

      if (!Array.isArray(parsedRatings)) {
        return [];
      }

      return parsedRatings as AppRating[];

    } catch (error) {

      console.error('Unable to read ratings:', error);

      this.storageMessage = 'Unable to read saved ratings.';

      return [];

    }

  }

  // =====================================
  // GET RATING FOR PARTICULAR REQUEST
  // =====================================

  getSavedRating(request: AppRequest): AppRating | undefined {

    return this.getRatings().find(
      item => item.requestId === request.reference
    );

  }

  // =====================================
  // DISPLAY SAVED STARS
  // =====================================

  getStarDisplay(rating: number): string {

    const safeRating = Math.max(
      0,
      Math.min(5, Math.floor(Number(rating) || 0))
    );

    return '★'.repeat(safeRating) +
           '☆'.repeat(5 - safeRating);

  }

  // =====================================
  // SUBMIT OR UPDATE RATING
  // =====================================

  submitRating(): void {

    if (!this.selectedRequest || this.selectedRating < 1) {
      return;
    }

    const ratings = this.getRatings();

    const ratingData: AppRating = {

      requestId: this.selectedRequest.reference,

      laboratory: this.getRequestLabName(this.selectedRequest),

      rating: this.selectedRating,

      feedback: this.feedback.trim(),

      createdAt: new Date().toISOString()

    };

    const existingIndex = ratings.findIndex(
      item => item.requestId === ratingData.requestId
    );

    if (existingIndex >= 0) {

      ratings[existingIndex] = ratingData;

    } else {

      ratings.push(ratingData);

    }

    try {

      localStorage.setItem(
        this.ratingsStorageKey,
        JSON.stringify(ratings)
      );

      this.ratingSubmitted = true;

      this.isEditingRating = true;

      this.storageMessage = '';

    } catch (error) {

      console.error('Unable to save rating:', error);

      this.storageMessage = 'Unable to save your rating. Please try again.';

    }

  }

  // =====================================
  // CLOSE RATING MODAL
  // =====================================

  closeRatingModal(): void {

    this.showRatingModal = false;

    this.ratingSubmitted = false;

    this.selectedRating = 0;

    this.hoverRating = 0;

    this.feedback = '';

    this.selectedRequest = null;

    this.isEditingRating = false;

  }

  // =====================================
  // OPEN CLEAR HISTORY MODAL
  // =====================================

  openClearModal(): void {

    this.showClearModal = true;

  }

  // =====================================
  // CLOSE CLEAR HISTORY MODAL
  // =====================================

  closeClearModal(): void {

    this.showClearModal = false;

  }

  // =====================================
  // CLEAR APP HISTORY
  // =====================================

  clearAppHistory(): void {

    try {

      // Remove saved ratings
      localStorage.removeItem(this.ratingsStorageKey);

      // Clear requests through RequestService
      this.requestService.clearDemoHistory();

      // Clear local request list
      this.requests = [];

      // Close modals
      this.showClearModal = false;

      this.closeRatingModal();

      // Clear messages
      this.storageMessage = '';

    } catch (error) {

      console.error('Unable to clear app history:', error);

      this.storageMessage =
        'Unable to clear app history. Please try again.';

    }

  }

  // =====================================
  // COMPONENT DESTROY
  // =====================================

  ngOnDestroy(): void {

    if (this.requestSubscription) {
      this.requestSubscription.unsubscribe();
    }

  }

}
