import { Component, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { RequestService } from 'src/app/services/request.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  // Mobile menu state
  isMenuOpen: boolean = false;

  // Total number of customer and laboratory requests
  requestCount: number = 0;

  // Subscription management
  private requestSubscription?: Subscription;

  constructor(
    private requestService: RequestService
  ) {}

  ngOnInit(): void {

    // Get live request count
    this.requestSubscription = this.requestService.requests$.subscribe(
      (requests) => {
        this.requestCount = requests.length;
      }
    );

  }

  // Toggle mobile menu
  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  // Close mobile menu
  closeMenu(): void {
    this.isMenuOpen = false;
  }

  // Unsubscribe when component is destroyed
  ngOnDestroy(): void {
    this.requestSubscription?.unsubscribe();
  }
}