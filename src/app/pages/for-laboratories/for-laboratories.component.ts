
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';

import {
  RequestService,
  LabApplication
} from 'src/app/services/request.service';

@Component({
  selector: 'app-for-laboratories',
  templateUrl: './for-laboratories.component.html',
  styleUrls: ['./for-laboratories.component.scss']
})
export class ForLaboratoriesComponent implements OnInit {

  // ==========================================
  // PROPERTIES
  // ==========================================

  labForm!: FormGroup;

  submitted = false;

  isSubmitting = false;

  showSuccessModal = false;

  submitError = '';

  selectedCapabilities: string[] = [];

  submittedLab: LabApplication | null = null;

  // ==========================================
  // CITY OPTIONS
  // ==========================================

  cities: string[] = [
    'Nagpur',
    'Amravati',
    'Pune',
    'Mumbai',
    'Ahmedabad',
    'Hyderabad',
    'Bengaluru'
  ];

  // ==========================================
  // TESTING CAPABILITIES
  // ==========================================

  capabilities: string[] = [
    'Concrete',
    'Cement',
    'Aggregates',
    'Soil',
    'Steel',
    'Bricks',
    'Water'
  ];

  // ==========================================
  // CONSTRUCTOR
  // ==========================================

  constructor(
    private fb: FormBuilder,
    private requestService: RequestService,
    private router: Router
  ) {}

  // ==========================================
  // INITIALIZATION
  // ==========================================

  ngOnInit(): void {
    this.initializeForm();
  }

  // ==========================================
  // INITIALIZE REGISTRATION FORM
  // ==========================================

  initializeForm(): void {

    this.labForm = this.fb.group({

      labName: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],

      city: [
        '',
        Validators.required
      ],

      area: [
        '',
        Validators.required
      ],

      address: [
        '',
        [
          Validators.required,
          Validators.minLength(5)
        ]
      ],

      accreditation: [
        '',
        Validators.required
      ],

      certificate: [''],

      pickup: [
        '',
        Validators.required
      ],

      contactName: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],

      mobile: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[6-9]\d{9}$/)
        ]
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      consent: [
        false,
        Validators.requiredTrue
      ]

    });

  }

  // ==========================================
  // FORM VALIDATION
  // ==========================================

  isInvalid(controlName: string): boolean {

    const control = this.labForm.get(controlName);

    return !!(
      control &&
      control.invalid &&
      (control.touched || this.submitted)
    );

  }

  // ==========================================
  // CHECK SELECTED CAPABILITY
  // ==========================================

  isCapabilitySelected(capability: string): boolean {

    return this.selectedCapabilities.includes(capability);

  }

  // ==========================================
  // SELECT / UNSELECT CAPABILITIES
  // ==========================================

  onCapabilityChange(
    event: Event,
    capability: string
  ): void {

    const checkbox = event.target as HTMLInputElement;

    if (checkbox.checked) {

      if (!this.selectedCapabilities.includes(capability)) {

        this.selectedCapabilities.push(capability);

      }

    } else {

      this.selectedCapabilities =
        this.selectedCapabilities.filter(
          item => item !== capability
        );

    }

  }

  // ==========================================
  // GENERATE APPLICATION REFERENCE
  // ==========================================

  generateReference(): string {

    const randomPart = Math.random()
      .toString(36)
      .substring(2, 7)
      .toUpperCase();

    const datePart = Date.now()
      .toString(36)
      .toUpperCase()
      .slice(-5);

    return `LAB-${datePart}-${randomPart}`;

  }

  // ==========================================
  // SUBMIT LABORATORY APPLICATION
  // ==========================================

  onSubmit(): void {

    this.submitted = true;

    this.submitError = '';

    // Prevent multiple submissions
    if (this.isSubmitting) {
      return;
    }

    // Validate form
    if (this.labForm.invalid) {

      this.labForm.markAllAsTouched();

      return;

    }

    // Validate testing capabilities
    if (this.selectedCapabilities.length === 0) {

      this.submitError =
        'Please select at least one testing capability.';

      return;

    }

    this.isSubmitting = true;

    const formValue = this.labForm.getRawValue();

    // ==========================================
    // CREATE LABORATORY APPLICATION
    // ==========================================

    const application: LabApplication = {

      id: Date.now(),

      reference: this.generateReference(),

      type: 'lab-application',

      title: `Laboratory Application - ${formValue.labName}`,

      labName: formValue.labName,

      city: formValue.city,

      area: formValue.area,

      address: formValue.address,

      accreditation: formValue.accreditation,

      certificate: formValue.certificate || '',

      pickup: formValue.pickup,

      capabilities: [...this.selectedCapabilities],

      contactName: formValue.contactName,

      mobile: formValue.mobile,

      email: formValue.email,

      status: 'Demo Application',

      createdAt: new Date().toISOString()

    };

    // ==========================================
    // SAVE APPLICATION USING REQUEST SERVICE
    // ==========================================

    try {

      // IMPORTANT:
      // This application uses the SAME LabApplication
      // interface imported from request.service.ts.

      this.requestService.addRequest(application);

      // Save submitted application for popup
      this.submittedLab = application;

      // Show success modal
      this.showSuccessModal = true;

      // Reset form
      this.labForm.reset();

      // Clear selected capabilities
      this.selectedCapabilities = [];

      this.submitted = false;

    } catch (error) {

      console.error(
        'Laboratory application submission failed:',
        error
      );

      this.submitError =
        'Something went wrong while submitting. Please try again.';

    } finally {

      this.isSubmitting = false;

    }

  }

  // ==========================================
  // CLOSE SUCCESS MODAL
  // ==========================================

  closeSuccessModal(): void {

    this.showSuccessModal = false;

  }

  // ==========================================
  // VIEW DEMO APPLICATIONS
  // ==========================================

  viewDemoApplications(): void {

    this.showSuccessModal = false;

    this.router.navigate(['/my-requests']);

  }

}
