import {
  Component,
  HostListener,
  OnDestroy,
  OnInit
} from '@angular/core';

import { Subscription } from 'rxjs';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

import { RequestService } from '../../services/request.service';

interface MenuItem {
  label: string;
  route: string;
  exact: boolean;
  type?: 'requests' | 'laboratory';
}

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {

  isMenuOpen = false;
  isScrolled = false;
  requestCount = 0;

  private subscriptions = new Subscription();

  menuItems: MenuItem[] = [
    {
      label: 'Home',
      route: '/',
      exact: true
    },
    {
      label: 'Find Labs',
      route: '/find-labs',
      exact: false
    },
    {
      label: 'Test Catalogue',
      route: '/test-catalogue',
      exact: false
    },
    {
      label: 'How It Works',
      route: '/how-it-works',
      exact: false
    },
    {
      label: 'My Requests',
      route: '/my-requests',
      exact: false,
      type: 'requests'
    },
    {
      label: 'For Laboratories',
      route: '/for-laboratories',
      exact: false,
      type: 'laboratory'
    }
  ];

  constructor(
    private router: Router,
    private requestService: RequestService
  ) {}

  ngOnInit(): void {
    this.updateScrollState();

    // Close mobile menu after route navigation
    const navigationSubscription = this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe(() => {
        this.closeMenu();
      });

    this.subscriptions.add(navigationSubscription);

    // Update request count from RequestService
    const requestSubscription = this.requestService.requests$
      .subscribe(requests => {
        this.requestCount = requests ? requests.length : 0;
      });

    this.subscriptions.add(requestSubscription);
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateScrollState();
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (window.innerWidth > 991) {
      this.closeMenu();
    }
  }

  private updateScrollState(): void {
    this.isScrolled = window.scrollY > 20;
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;

    // Prevent background scrolling while mobile menu is open
    document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
  }

  closeMenu(): void {
    this.isMenuOpen = false;
    document.body.style.overflow = '';
  }

  ngOnDestroy(): void {
    this.closeMenu();
    this.subscriptions.unsubscribe();
  }
}