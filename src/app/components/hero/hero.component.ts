
import {
  Component,
  ElementRef,
  OnInit,
  ViewChild
} from '@angular/core';

import { NgForm } from '@angular/forms';

interface Lab {
  id: number;
  name: string;
  initials: string;
  area: string;
  city: string;
  distance: number;
  materials: string[];
  test: string;
  price: number;
  unit: string;
  days: number;
  pickup: boolean;
  priority: boolean;
}

interface QuoteRequest {
  labId: number;
  labName: string;
  test: string;
  name: string;
  phone: string;
  quantity: number;
  pickup: boolean;
}

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit {

  @ViewChild('comparisonDialog', { static: true })
  comparisonDialog!: ElementRef<HTMLDialogElement>;

  @ViewChild('detailsDialog', { static: true })
  detailsDialog!: ElementRef<HTMLDialogElement>;

  @ViewChild('quoteDialog', { static: true })
  quoteDialog!: ElementRef<HTMLDialogElement>;

  @ViewChild('resultsSection', { static: true })
  resultsSection!: ElementRef<HTMLElement>;

  ngOnInit(): void {
    // Homepage initialization.
  }

  readonly cities: string[] = [
    'Nagpur',
    'Pune',
    'Mumbai',
    'Amravati'
  ];

  readonly materials = [
    { name: 'Concrete', icon: '▧' },
    { name: 'Cement', icon: '◇' },
    { name: 'Aggregates', icon: '◌' },
    { name: 'Soil', icon: '≋' },
    { name: 'Steel', icon: '⋈' },
    { name: 'Bricks', icon: '▤' },
    { name: 'Water', icon: '♧' }
  ];

  readonly tests: string[] = [
    'Concrete cube compressive strength',
    'Soil grain size analysis'
  ];

  readonly benefits: string[] = [
    'Clear test information',
    'Indicative pricing',
    'Local lab discovery'
  ];

  readonly steps = [
    {
      number: '01',
      icon: '⌕',
      title: 'Find the right test',
      description:
        'Start with your material and city. Browse test purposes, sample guidance and illustrative costs.'
    },
    {
      number: '02',
      icon: '⇄',
      title: 'Choose a suitable lab',
      description:
        'Compare test availability, indicative pricing, report timing and sample pickup options.'
    },
    {
      number: '03',
      icon: '↗',
      title: 'Request a quote',
      description:
        'Share your sample and project requirements, then review the estimate. Demo requests are not submitted to a laboratory.'
    }
  ];

  // Illustrative data only. These are not verified laboratory listings.
  readonly labs: Lab[] = [
    {
      id: 1,
      name: 'Central Materials Lab',
      initials: 'CM',
      area: 'Hingna Industrial Estate',
      city: 'Nagpur',
      distance: 8.2,
      materials: [
        'Concrete',
        'Cement',
        'Aggregates',
        'Steel',
        'Bricks',
        'Water'
      ],
      test: 'Concrete cube compressive strength',
      price: 350,
      unit: 'cube',
      days: 1,
      pickup: true,
      priority: true
    },
    {
      id: 2,
      name: 'Orange City Geotechnics',
      initials: 'OG',
      area: 'Butibori',
      city: 'Nagpur',
      distance: 23.4,
      materials: [
        'Soil',
        'Aggregates',
        'Water'
      ],
      test: 'Soil grain size analysis',
      price: 910,
      unit: 'sample',
      days: 4,
      pickup: true,
      priority: false
    },
    {
      id: 3,
      name: 'BuildSure Testing Centre',
      initials: 'BS',
      area: 'Wardha Road',
      city: 'Nagpur',
      distance: 5.6,
      materials: [
        'Concrete',
        'Cement',
        'Aggregates',
        'Soil',
        'Steel',
        'Bricks'
      ],
      test: 'Concrete cube compressive strength',
      price: 450,
      unit: 'cube',
      days: 3,
      pickup: true,
      priority: false
    },
    {
      id: 4,
      name: 'Deccan Geo & Materials',
      initials: 'DG',
      area: 'Besa Road',
      city: 'Nagpur',
      distance: 4.1,
      materials: [
        'Soil',
        'Aggregates',
        'Concrete',
        'Bricks'
      ],
      test: 'Soil grain size analysis',
      price: 730,
      unit: 'sample',
      days: 2,
      pickup: false,
      priority: true
    }
  ];

  // Search state
  selectedCity = 'Nagpur';
  selectedTest = '';
  keyword = '';

  appliedCity = 'Nagpur';
  appliedTest = '';
  appliedKeyword = '';

  // Filter state
  materialFilter = '';
  priceFilter = '';
  pickupOnly = false;
  priorityOnly = false;
  sortBy = 'recommended';

  // Comparison state
  selectedIds: number[] = [];

  // Dialog state
  activeLab: Lab | null = null;

  // Quote form state
  quote = {
    name: '',
    phone: '',
    quantity: 1,
    pickup: false
  };

  requests: QuoteRequest[] = [];
  statusMessage = '';

  get filteredLabs(): Lab[] {
    const keyword = this.appliedKeyword.trim().toLowerCase();

    const results = this.labs.filter((lab) => {
      const searchableText = [
        lab.name,
        lab.area,
        lab.city,
        lab.test,
        ...lab.materials
      ].join(' ').toLowerCase();

      return (
        lab.city === this.appliedCity &&
        (!this.appliedTest || lab.test === this.appliedTest) &&
        (!keyword || searchableText.includes(keyword)) &&
        (!this.materialFilter ||
          lab.materials.includes(this.materialFilter)) &&
        (!this.priceFilter ||
          lab.price <= Number(this.priceFilter)) &&
        (!this.pickupOnly || lab.pickup) &&
        (!this.priorityOnly || lab.priority)
      );
    });

    // Sort a copy so the original demo dataset is not mutated.
    switch (this.sortBy) {
      case 'price-low':
        return [...results].sort((a, b) => a.price - b.price);

      case 'price-high':
        return [...results].sort((a, b) => b.price - a.price);

      case 'days':
        return [...results].sort((a, b) => a.days - b.days);

      case 'distance':
        return [...results].sort((a, b) => a.distance - b.distance);

      default:
        return results;
    }
  }

  get selectedLabs(): Lab[] {
    return this.labs.filter(
      (lab) => this.selectedIds.includes(lab.id)
    );
  }

  search(): void {
    this.appliedCity = this.selectedCity;
    this.appliedTest = this.selectedTest;
    this.appliedKeyword = this.keyword.trim();
    this.statusMessage = '';

    this.scrollToResults();
  }

  browseMaterial(material: string): void {
    this.materialFilter =
      this.materialFilter === material ? '' : material;

    this.statusMessage = '';
    this.scrollToResults();
  }

  resetFilters(): void {
    this.materialFilter = '';
    this.priceFilter = '';
    this.pickupOnly = false;
    this.priorityOnly = false;
    this.sortBy = 'recommended';
    this.statusMessage = '';
  }

  clearSearch(): void {
    this.selectedCity = 'Nagpur';
    this.selectedTest = '';
    this.keyword = '';

    this.appliedCity = 'Nagpur';
    this.appliedTest = '';
    this.appliedKeyword = '';

    this.resetFilters();
    this.clearComparison();
    this.statusMessage = '';
  }

  isSelected(id: number): boolean {
    return this.selectedIds.includes(id);
  }

  toggleCompare(id: number): void {
    if (this.isSelected(id)) {
      this.selectedIds = this.selectedIds.filter(
        (value) => value !== id
      );
      this.statusMessage = '';
      return;
    }

    if (this.selectedIds.length >= 3) {
      this.statusMessage =
        'You can compare a maximum of three laboratories.';
      return;
    }

    this.selectedIds = [...this.selectedIds, id];
    this.statusMessage = '';
  }

  clearComparison(): void {
    this.selectedIds = [];
  }

  openComparison(): void {
    if (this.selectedIds.length < 2) {
      this.statusMessage =
        'Select at least two laboratories to compare.';
      return;
    }

    const dialog = this.comparisonDialog.nativeElement;

    if (!dialog.open) {
      dialog.showModal();
    }
  }

  showDetails(lab: Lab): void {
    this.activeLab = lab;

    const dialog = this.detailsDialog.nativeElement;

    if (!dialog.open) {
      dialog.showModal();
    }
  }

  openQuote(lab: Lab, form: NgForm): void {
    this.activeLab = lab;
    this.statusMessage = '';

    this.quote = {
      name: '',
      phone: '',
      quantity: 1,
      pickup: false
    };

    form.resetForm(this.quote);

    const dialog = this.quoteDialog.nativeElement;

    if (!dialog.open) {
      dialog.showModal();
    }
  }

  saveQuote(form: NgForm): void {
    const quantity = Number(this.quote.quantity);

    if (
      form.invalid ||
      !this.activeLab ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      form.control.markAllAsTouched();
      return;
    }

    const labName = this.activeLab.name;

    this.requests.push({
      labId: this.activeLab.id,
      labName: this.activeLab.name,
      test: this.activeLab.test,
      name: this.quote.name.trim(),
      phone: this.quote.phone.trim(),
      quantity,
      pickup: this.activeLab.pickup && this.quote.pickup
    });

    this.quoteDialog.nativeElement.close();

    this.statusMessage =
      `Demo request saved for ${labName}. ` +
      'It remains in this page session and has not been sent.';
  }

  scrollToResults(): void {
    this.resultsSection.nativeElement.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  trackByLab(index: number, lab: Lab): number {
    return lab.id;
  }
}
