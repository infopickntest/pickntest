
import {
  Component,
  HostListener,
  OnInit
} from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  isScrolled = false;
  isMenuOpen = false;
  isSearchOpen = false;

  requestCount = 0;

  // NAVIGATION ITEMS
  menuItems = [
    {
      label: 'Home',
      route: '/',
      exact: true,
      type: 'default'
    },
    {
      label: 'Find Labs',
      route: '/find-labs',
      exact: false,
      type: 'default'
    },
    {
      label: 'Test Catalogue',
      route: '/test-catalogue',
      exact: false,
      type: 'default'
    },
    {
      label: 'How It Works',
      route: '/how-it-works',
      exact: false,
      type: 'default'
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

  // INITIALIZATION
  ngOnInit(): void {
    this.onWindowScroll();
  }

  // HEADER SCROLL EFFECT
  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled = window.scrollY > 20;
  }

  // TOGGLE MOBILE MENU
  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;

    if (this.isMenuOpen) {
      this.closeSearch();
    }
  }

  // CLOSE MOBILE MENU
  closeMenu(): void {
    this.isMenuOpen = false;
  }

  // TOGGLE SEARCH
  toggleSearch(): void {
    this.isSearchOpen = !this.isSearchOpen;

    if (this.isSearchOpen) {
      this.closeMenu();
    }
  }

  // CLOSE SEARCH
  closeSearch(): void {
    this.isSearchOpen = false;
  }

  // UPDATE REQUEST COUNT
  updateRequestCount(count: number): void {
    this.requestCount = Math.max(0, count);
  }

  // CLOSE MENU ON DESKTOP RESIZE
  @HostListener('window:resize')
  onWindowResize(): void {
    if (window.innerWidth > 992) {
      this.closeMenu();
    }
  }

  // CLOSE MENU AND SEARCH WITH ESCAPE
  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
    this.closeSearch();
  }

}
