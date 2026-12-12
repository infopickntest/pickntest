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
footerLinks: FooterLink[] = [
    {
      label: 'Explore tests',
      path: '/test-catalogue'
    },
    {
      label: 'Join as a lab',
      path: '/for-laboratories'
    },
    {
      label: 'About this prototype',
      path: '/about'
    }
  ];
  constructor() { }

  ngOnInit(): void {
  }

}
