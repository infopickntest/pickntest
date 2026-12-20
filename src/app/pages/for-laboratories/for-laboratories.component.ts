
import { Component, OnInit, OnDestroy } from '@angular/core';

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

import { Subscription } from 'rxjs';

@Component({
  selector: 'app-for-laboratories',
  templateUrl: './for-laboratories.component.html',
  styleUrls: ['./for-laboratories.component.scss']
})
export class ForLaboratoriesComponent implements OnInit, OnDestroy {

  labForm!: FormGroup;

  submitted = false;
  isSubmitting = false;
  showSuccessModal = false;

  submitError = '';

  selectedCapabilities: string[] = [];

  submittedLab: LabApplication | null = null;

  private formSubscription?: Subscription;

  cities: string[] = [
    'Nagpur',
    'Amravati',
    'Pune',
    'Mumbai',
    'Ahmedabad',
    'Hyderabad',
    'Bengaluru'
  ];

  capabilities: string[] = [
    'Concrete',
    'Cement',
    'Aggregates',
    'Soil',
    'Steel',
    'Bricks',
    'Water'
  ];

  constructor(
    private fb: FormBuilder,
    private requestService: RequestService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.watchAccreditation();
  }

  ngOnDestroy(): void {
    this.formSubscription?.unsubscribe();
  }

  // FORM INITIALIZATION

  initializeForm(): void {

    this.labForm = this.fb.group({

      labName: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(100)
        ]
      ],

      city: ['', Validators.required],

      area: [
        '',
        [
          Validators.required,
          Validators.minLength(2)
        ]
      ],

      address: [
        '',
        [
          Validators.required,
          Validators.minLength(5),
          Validators.maxLength(300)
        ]
      ],

      accreditation: ['', Validators.required],

      certificate: [''],

      pickup: ['', Validators.required],

      contactName: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(80)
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

      consent: [false, Validators.requiredTrue]

    });

  }

  // DYNAMIC NABL VALIDATION

  watchAccreditation(): void {

    const accreditationControl =
      this.labForm.get('accreditation');

    const certificateControl =
      this.labForm.get('certificate');

    if (!accreditationControl || !certificateControl) {
      return;
    }

    this.formSubscription =
      accreditationControl.valueChanges.subscribe(value => {

        if (value === 'NABL Accredited') {

          certificateControl.setValidators([
            Validators.required,
            Validators.minLength(3)
          ]);

        } else {

          certificateControl.clearValidators();
          certificateControl.setValue('', { emitEvent: false });
          certificateControl.markAsUntouched();

        }

        certificateControl.updateValueAndValidity();

      });

  }

  // LIVE FORM PROGRESS

  get totalFieldCount(): number {

    const baseCount = 11;

    return this.labForm?.get('accreditation')?.value === 'NABL Accredited'
      ? baseCount + 1
      : baseCount;

  }

  get completedFieldCount(): number {

    if (!this.labForm) {
      return 0;
    }

    const requiredControls = [
      'labName',
      'city',
      'area',
      'address',
      'accreditation',
      'pickup',
      'contactName',
      'mobile',
      'email',
      'consent'
    ];

    let completed = 0;

    requiredControls.forEach(controlName => {

      const control = this.labForm.get(controlName);

      if (control && control.valid) {
        completed++;
      }

    });

    // Capability selection counts as one completed section.
    if (this.selectedCapabilities.length > 0) {
      completed++;
    }

    // Certificate is required for NABL selection.
    if (
      this.labForm.get('accreditation')?.value === 'NABL Accredited' &&
      this.labForm.get('certificate')?.valid
    ) {
      completed++;
    }

    return completed;

  }

  get completionPercentage(): number {

    if (!this.labForm) {
      return 0;
    }

    return Math.round(
      (this.completedFieldCount / this.totalFieldCount) * 100
    );

  }

  // FIELD VALIDATION

  isInvalid(controlName: string): boolean {

    const control = this.labForm.get(controlName);

    return !!(
      control &&
      control.invalid &&
      (control.touched || this.submitted)
    );

  }

  // CAPABILITY SELECTION

  isCapabilitySelected(capability: string): boolean {

    return this.selectedCapabilities.includes(capability);

  }

  onCapabilityChange(
    event: Event,
    capability: string
  ): void {

    const checkbox = event.target as HTMLInputElement;

    if (checkbox.checked) {

      if (!this.selectedCapabilities.includes(capability)) {
        this.selectedCapabilities = [
          ...this.selectedCapabilities,
          capability
        ];
      }

    } else {

      this.selectedCapabilities =
        this.selectedCapabilities.filter(
          item => item !== capability
        );

    }

  }

  // APPLICATION REFERENCE

  generateReference(): string {

    const randomPart = Math.random()
      .toString(36)
      .substring(2, 7)
      .toUpperCase();

    const datePart = Date.now()
      .toString(36)
      .toUpperCase()
      .slice(-5);

    return `PNT-LAB-${datePart}-${randomPart}`;

  }

  // SUBMIT APPLICATION

  onSubmit(): void {

    this.submitted = true;
    this.submitError = '';

    if (this.isSubmitting) {
      return;
    }

    if (this.labForm.invalid) {

      this.labForm.markAllAsTouched();

      this.submitError =
        'Please complete all required fields correctly.';

      return;

    }

    if (this.selectedCapabilities.length === 0) {

      this.submitError =
        'Please select at least one testing capability.';

      return;

    }

    this.isSubmitting = true;

    const formValue = this.labForm.getRawValue();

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

    try {

      // Existing local RequestService integration.
      this.requestService.addRequest(application);

      this.submittedLab = application;

      this.showSuccessModal = true;

      this.resetForm();

    } catch (error) {

      console.error(
        'Laboratory application submission failed:',
        error
      );

      this.submitError =
        'Unable to save the demo application. Please try again.';

    } finally {

      this.isSubmitting = false;

    }

  }

  // RESET FORM

  resetForm(): void {

    this.labForm.reset({
      labName: '',
      city: '',
      area: '',
      address: '',
      accreditation: '',
      certificate: '',
      pickup: '',
      contactName: '',
      mobile: '',
      email: '',
      consent: false
    });

    this.selectedCapabilities = [];
    this.submitted = false;
    this.submitError = '';

  }

  // CLOSE MODAL

  closeSuccessModal(): void {

    this.showSuccessModal = false;

  }

  // NAVIGATE TO DEMO REQUESTS

  viewDemoApplications(): void {

    this.showSuccessModal = false;

    this.router.navigate(['/my-requests']);

  }

}
