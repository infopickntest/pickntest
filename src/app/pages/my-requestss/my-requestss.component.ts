
import { Component, HostListener, OnInit } from '@angular/core';

export interface DemoRequest {
  reference: string;
  type: 'quote' | 'lab-application';
  title: string;
  labName: string;
  city: string;
  createdAt: string;
}

@Component({
  selector: 'app-my-requestss',
  templateUrl: './my-requestss.component.html',
  styleUrls: ['./my-requestss.component.scss']
})
export class MyRequestssComponent implements OnInit {

  private readonly storageKey = '9klab-demo-requests';

  requests: DemoRequest[] = [];
  storageMessage = '';
  showClearModal = false;

  ngOnInit(): void {
    this.loadRequests();
  }

  // Update the list if another browser tab changes the saved history.
  @HostListener('window:storage', ['$event'])
  onStorageChange(event: StorageEvent): void {
    if (event.key === this.storageKey || event.key === null) {
      this.loadRequests();
    }
  }

  // Load demo requests from localStorage.
  loadRequests(): void {
    this.storageMessage = '';

    if (typeof window === 'undefined') {
      return;
    }

    try {
      const savedValue = window.localStorage.getItem(this.storageKey);

      if (!savedValue) {
        this.requests = [];
        return;
      }

      const parsed: unknown = JSON.parse(savedValue);

      if (!Array.isArray(parsed)) {
        this.requests = [];
        this.storageMessage = 'Saved demo data could not be read.';
        return;
      }

      this.requests = parsed
        .filter((item: unknown): item is DemoRequest =>
          this.isDemoRequest(item)
        )
        .map((item: DemoRequest): DemoRequest => ({
          reference: item.reference,
          type: item.type,
          title: item.title,
          labName: item.labName,
          city: item.city,
          createdAt: item.createdAt
        }))
        .sort(
          (a: DemoRequest, b: DemoRequest) =>
            Date.parse(b.createdAt) - Date.parse(a.createdAt)
        );

    } catch {
      this.requests = [];
      this.storageMessage =
        'Browser storage is unavailable or the saved demo data could not be read.';
    }
  }

  // Track each request using its unique reference.
  trackByRequest(_index: number, request: DemoRequest): string {
    return request.reference;
  }

  // Validate the saved request structure.
  private isDemoRequest(value: unknown): value is DemoRequest {
    if (typeof value !== 'object' || value === null) {
      return false;
    }

    const item = value as Record<string, unknown>;

    return (
      typeof item['reference'] === 'string' &&
      (item['type'] === 'quote' ||
        item['type'] === 'lab-application') &&
      typeof item['title'] === 'string' &&
      typeof item['labName'] === 'string' &&
      typeof item['city'] === 'string' &&
      typeof item['createdAt'] === 'string' &&
      Number.isFinite(Date.parse(item['createdAt']))
    );
  }

  // Open confirmation modal.
  openClearModal(): void {
    this.showClearModal = true;
  }

  // Close confirmation modal.
  closeClearModal(): void {
    this.showClearModal = false;
  }

  // Remove all saved demo request history.
  clearDemoHistory(): void {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(this.storageKey);
      }

      this.requests = [];
      this.storageMessage = '';
      this.closeClearModal();

    } catch {
      this.storageMessage = 'Unable to clear saved demo history.';
    }
  }
}
