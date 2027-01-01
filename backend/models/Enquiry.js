
const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: 2,
      maxlength: 100
    },

    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
      maxlength: 254
    },

    mobile: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
      match: [/^[0-9]{10}$/, 'Enter a valid 10-digit mobile number']
    },

    companyName: {
      type: String,
      trim: true,
      maxlength: 150,
      default: ''
    },

    city: {
      type: String,
      trim: true,
      default: ''
    },

    productService: {
      type: String,
      required: [true, 'Please select a product or service'],
      trim: true
    },

    subject: {
      type: String,
      required: [true, 'Subject is required'],
      trim: true,
      maxlength: 200
    },

    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      maxlength: 3000
    },

    status: {
      type: String,
      enum: ['New', 'In Progress', 'Resolved', 'Closed'],
      default: 'New'
    }
  },
  {
    timestamps: true
  }
);

module.exports =
  mongoose.models.Enquiry ||
  mongoose.model('Enquiry', enquirySchema);
