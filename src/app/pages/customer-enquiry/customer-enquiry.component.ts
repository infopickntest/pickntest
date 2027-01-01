
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import { EnquiryService } from '../../services/enquiry.service';

@Component({
  selector: 'app-customer-enquiry',
  templateUrl: './customer-enquiry.component.html',
  styleUrls: ['./customer-enquiry.component.scss']
})
export class CustomerEnquiryComponent {

  enquiryForm: FormGroup;

  isSubmitting = false;

  successMessage = '';
  errorMessage = '';

  services: string[] = [
    'Blood Test',
    'Full Body Checkup',
    'Health Package',
    'Diagnostic Test',
    'Other'
  ];

  constructor(
    private fb: FormBuilder,
    private enquiryService: EnquiryService
  ) {

    this.enquiryForm = this.fb.group({

      customerName: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(100)
      ]],

      email: ['', [
        Validators.required,
        Validators.email,
        Validators.maxLength(254)
      ]],

      phone: ['', [
        Validators.required,
        Validators.pattern(/^[6-9][0-9]{9}$/)
      ]],

      companyName: [''],

      city: [''],

      service: ['', Validators.required],

      subject: ['', [
        Validators.required,
        Validators.maxLength(200)
      ]],

      message: ['', [
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(3000)
      ]]

    });

  }

  // Form controls getter
  get f() {
    return this.enquiryForm.controls;
  }

  // Submit Customer Enquiry
  submitEnquiry(): void {

    this.successMessage = '';
    this.errorMessage = '';

    // Check form validation
    if (this.enquiryForm.invalid) {

      this.enquiryForm.markAllAsTouched();

      return;
    }

    this.isSubmitting = true;

    // Map Angular form fields to MongoDB schema
    const formValue = this.enquiryForm.value;

    const enquiryData = {

      fullName: formValue.customerName.trim(),

      email: formValue.email.trim().toLowerCase(),

      mobile: formValue.phone.trim(),

      companyName: formValue.companyName?.trim() || '',

      city: formValue.city?.trim() || '',

      productService: formValue.service,

      subject: formValue.subject.trim(),

      message: formValue.message.trim()

    };

    // Call Backend API
    this.enquiryService.submitEnquiry(enquiryData)
      .subscribe({

        next: (response) => {

          this.successMessage =
            response.message ||
            'Your enquiry has been submitted successfully!';

          this.enquiryForm.reset();

          this.isSubmitting = false;

        },

        error: (error) => {

          console.error('Enquiry Submission Error:', error);

          this.errorMessage =
            error.error?.message ||
            'Something went wrong. Please try again.';

          this.isSubmitting = false;

        }

      });

  }

  // Reset Form
  resetForm(): void {

    this.enquiryForm.reset();

    this.successMessage = '';

    this.errorMessage = '';

    this.isSubmitting = false;

  }

}
