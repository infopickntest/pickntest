
import { Component, OnInit } from '@angular/core';

interface JourneyStep {
  number: string;
  icon: 'search' | 'compare' | 'request';
  title: string;
  description: string;
  detailTitle: string;
  detail: string;
  actionLabel: string;
  route: string;
  note: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-how-it-works',
  templateUrl: './how-it-works.component.html',
  styleUrls: ['./how-it-works.component.scss']
})
export class HowItWorksComponent implements OnInit {

  selectedStepIndex = 0;
  activeFaqIndex: number | null = 0;

  steps: JourneyStep[] = [
    {
      number: '01',
      icon: 'search',
      title: 'Find the right test',
      description:
        'Start with your material, testing requirement and preferred city.',

      detailTitle: 'Start with your testing requirement.',
      detail:
        'Explore the test catalogue to understand available tests for concrete, soil, cement, steel, aggregates and other materials. Choose a suitable test and explore the information available.',

      actionLabel: 'Explore test catalogue',
      route: '/test-catalogue',
      note: 'Browse the available test information.'
    },
    {
      number: '02',
      icon: 'compare',
      title: 'Explore suitable labs',
      description:
        'Discover laboratories and review their available information.',

      detailTitle: 'Explore laboratory options.',
      detail:
        'Search using your city and testing requirement. Review available laboratory information and compare the details displayed. Confirm test availability, accreditation scope and commercial terms directly with the laboratory.',

      actionLabel: 'Find testing laboratories',
      route: '/find-labs',
      note: 'Laboratory information and availability must be confirmed.'
    },
    {
      number: '03',
      icon: 'request',
      title: 'Send your enquiry',
      description:
        'Share your requirements so the next steps can be discussed.',

      detailTitle: 'Tell us what your project needs.',
      detail:
        'Provide details such as your material, required test, location and sample quantity. The PickNTest enquiry workflow is intended to help coordinate quotation discussions with laboratories.',

      actionLabel: 'Start exploring labs',
      route: '/find-labs',
      note: 'The current prototype does not confirm live bookings or payments.'
    }
  ];

  faqs: FaqItem[] = [
    {
      question: 'Does a NABL declaration mean every test is covered?',
      answer:
        'No. Accreditation applies to a laboratory’s specified scope. Always verify the current certificate, relevant test method and scope with the laboratory and the accreditation authority before making a decision.'
    },
    {
      question: 'Are the displayed testing prices final?',
      answer:
        'Any illustrative prices are estimates, not confirmed quotations. Ask the laboratory to confirm the test scope, number of specimens, taxes, sample preparation, pickup charges and additional services.'
    },
    {
      question: 'When does report turnaround begin?',
      answer:
        'Confirm the timeline with the laboratory. It may depend on sample receipt, acceptance, preparation, required curing or test age, and the agreed testing schedule.'
    },
    {
      question: 'What happens when I submit a request?',
      answer:
        'The intended PickNTest workflow is to receive your enquiry and coordinate quotation discussions. The current prototype does not guarantee a live laboratory booking, payment or external submission.'
    },
    {
      question: 'Can I request an unlisted test?',
      answer:
        'The prototype currently displays a limited set of tests and locations. Additional tests and locations can be supported as the platform expands.'
    }
  ];

  constructor() { }

  ngOnInit(): void { }

  get selectedStep(): JourneyStep {
    return this.steps[this.selectedStepIndex];
  }

  get progressPercentage(): number {
    return Math.round(
      ((this.selectedStepIndex + 1) / this.steps.length) * 100
    );
  }

  selectStep(index: number): void {
    if (index >= 0 && index < this.steps.length) {
      this.selectedStepIndex = index;
    }
  }

  toggleFaq(index: number): void {
    this.activeFaqIndex =
      this.activeFaqIndex === index ? null : index;
  }
}
