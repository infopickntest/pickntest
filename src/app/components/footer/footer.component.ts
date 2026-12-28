import { Component, OnInit } from '@angular/core';

interface FooterLink {
  label: string;
  path: string;
}
@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
  ngOnInit(): void {
    
  }
currentYear: number = new Date().getFullYear();

  footerLinks = [
    { label: 'Home', path: '/' },
    { label: 'Find Labs', path: '/find-labs' },
    { label: 'Test Catalogue', path: '/test-catalogue' },
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'For Laboratories', path: '/for-laboratories' },
    { label: 'My Requests', path: '/my-requests' }
  ];

  socialLinks = [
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

  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}