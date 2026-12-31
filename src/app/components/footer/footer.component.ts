
import {
  Component,
  HostListener,
  OnDestroy,
  OnInit
} from '@angular/core';

interface FooterLink {
  label: string;
  path: string;
}

interface SocialLink {
  name: string;
  icon: string;
  url: string;
}

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit, OnDestroy {

  currentYear = new Date().getFullYear();

  showBackToTop = false;

  email = '';
  newsletterMessage = '';
  newsletterSuccess = false;
  isSubmitting = false;

  private messageTimer: ReturnType<typeof setTimeout> | undefined;

  /* ============================================
     QUICK NAVIGATION LINKS
  ============================================ */

  footerLinks: FooterLink[] = [
    { label: 'Home', path: '/' },
    { label: 'Find Laboratories', path: '/find-labs' },
    { label: 'Test Catalogue', path: '/test-catalogue' },
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'For Laboratories', path: '/for-laboratories' },
    { label: 'My Requests', path: '/my-requests' }
  ];

  /* ============================================
     TESTING SERVICES
  ============================================ */

  serviceLinks: FooterLink[] = [
    { label: 'Cement Testing', path: '/test-catalogue' },
    { label: 'Concrete Testing', path: '/test-catalogue' },
    { label: 'Soil Testing', path: '/test-catalogue' },
    { label: 'Steel Testing', path: '/test-catalogue' },
    { label: 'Aggregate Testing', path: '/test-catalogue' },
    { label: 'Bitumen Testing', path: '/test-catalogue' },
    { label: 'Water Testing', path: '/test-catalogue' },
    { label: 'Brick Testing', path: '/test-catalogue' }
  ];

  /* ============================================
     SOCIAL MEDIA
     Replace placeholder URLs with official profiles.
  ============================================ */

  socialLinks: SocialLink[] = [
    {
      name: 'LinkedIn',
      icon: 'fa-brands fa-linkedin-in',
      url: 'https://www.linkedin.com/'
    },
    {
      name: 'Instagram',
      icon: 'fa-brands fa-instagram',
      url: 'https://www.instagram.com/'
    },
    {
      name: 'Facebook',
      icon: 'fa-brands fa-facebook-f',
      url: 'https://www.facebook.com/'
    },
    {
      name: 'YouTube',
      icon: 'fa-brands fa-youtube',
      url: 'https://www.youtube.com/'
    }
  ];

  ngOnInit(): void {
    this.checkScrollPosition();
  }

  /* ============================================
     SCROLL DETECTION
  ============================================ */

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.checkScrollPosition();
  }

  private checkScrollPosition(): void {
    this.showBackToTop = window.scrollY > 300;
  }

  /* ============================================
     SMOOTH BACK TO TOP
  ============================================ */

  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  /* ============================================
     NEWSLETTER VALIDATION
     Backend/API connection is still required.
  ============================================ */

  subscribeNewsletter(): void {

    const enteredEmail = this.email.trim();

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!enteredEmail) {
      this.showNewsletterMessage(
        'Please enter your email address.',
        false
      );
      return;
    }

    if (!emailPattern.test(enteredEmail)) {
      this.showNewsletterMessage(
        'Please enter a valid email address.',
        false
      );
      return;
    }

    if (this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;

    // Connect your newsletter API here before enabling subscriptions.
    this.isSubmitting = false;

    this.showNewsletterMessage(
      'Newsletter subscription is not available yet. Please try again later.',
      false
    );
  }

  /* ============================================
     NEWSLETTER MESSAGE
  ============================================ */

  private showNewsletterMessage(
    message: string,
    success: boolean
  ): void {

    this.clearNewsletterMessage();

    this.newsletterMessage = message;
    this.newsletterSuccess = success;

    this.messageTimer = setTimeout(() => {
      this.clearNewsletterMessage();
    }, 5000);
  }

  private clearNewsletterMessage(): void {

    if (this.messageTimer) {
      clearTimeout(this.messageTimer);
      this.messageTimer = undefined;
    }

    this.newsletterMessage = '';
    this.newsletterSuccess = false;
  }

  /* ============================================
     CLEANUP
  ============================================ */

  ngOnDestroy(): void {
    if (this.messageTimer) {
      clearTimeout(this.messageTimer);
    }
  }
}
