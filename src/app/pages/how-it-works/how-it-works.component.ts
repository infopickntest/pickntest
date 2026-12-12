import { Component, OnInit } from '@angular/core';
interface JourneyStep {
  number: string;
  icon: 'search' | 'compare' | 'request';
  title: string;
  description: string;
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

  constructor() { }

  ngOnInit(): void {
  }
 // Open the first question initially.
  activeFaqIndex: number | null = 0;

  steps: JourneyStep[] = [
    {
      number: '01',
      icon: 'search',
      title: 'Find the right test',
      description:
        'Start with your material and city. Browse test purposes, sample guidance and illustrative costs.'
    },
    {
      number: '02',
      icon: 'compare',
      title: 'Choose a suitable lab',
      description:
        'Compare test availability, indicative pricing, report timing and sample pickup options.'
    },
    {
      number: '03',
      icon: 'request',
      title: 'Request a quote',
      description:
        'Share your sample and project requirements, then review the estimate. In this MVP, every request stays simulated.'
    }
  ];

  faqs: FaqItem[] = [
    {
      question: 'Does a NABL declaration mean every test is covered?',
      answer:
        'Accreditation applies to a laboratory’s specified scope. This prototype uses fictional declarations. For a real booking, verify the lab’s current certificate, relevant test method and scope with the lab and the accreditation authority.'
    },
    {
      question: 'What is included in the displayed price?',
      answer:
        'Displayed prices are illustrative estimates. Ask the laboratory to confirm the test scope, number of specimens, taxes, sample preparation, pickup charges and any additional services before proceeding.'
    },
    {
      question: 'When does report turnaround begin?',
      answer:
        'Confirm this with the laboratory. Timing may depend on sample receipt, acceptance, preparation, required curing or test age, and the agreed testing schedule.'
    },
    {
      question: 'What happens when I submit a request?',
      answer:
        'In this MVP, requests are simulated. No live laboratory booking, payment or external submission takes place.'
    },
    {
      question: 'Can I use my own city or request an unlisted test?',
      answer:
        'This prototype shows a limited set of cities and tests. Support for additional locations and custom test requests can be added as the platform develops.'
    }
  ];

  toggleFaq(index: number): void {
    this.activeFaqIndex =
      this.activeFaqIndex === index ? null : index;
  }
}
