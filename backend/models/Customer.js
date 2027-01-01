
const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true,
      minlength: 2,
      maxlength: 100
    },

    email: {
      type: String,
      required: [true, 'Email address is required'],
      lowercase: true,
      trim: true,
      maxlength: 254,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please enter a valid email address'
      ]
    },

    mobile: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
      match: [
        /^[0-9]{10}$/,
        'Please enter a valid 10-digit mobile number'
      ]
    },

    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true
    },

    passwordHash: {
      type: String,
      select: false
    },

    isRegistered: {
      type: Boolean,
      default: false
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

module.exports =
  mongoose.models.Customer ||
  mongoose.model('Customer', customerSchema);
