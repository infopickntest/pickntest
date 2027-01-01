const Enquiry = require('../models/Enquiry');

// Create a new enquiry
const createEnquiry = async (req, res) => {
  try {
    const {
      fullName,
      email,
      mobile,
      companyName,
      city,
      productService,
      subject,
      message
    } = req.body;

    const enquiry = await Enquiry.create({
      fullName,
      email,
      mobile,
      companyName,
      city,
      productService,
      subject,
      message
    });

    return res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: enquiry
    });

  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    console.error('Create Enquiry Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to submit enquiry'
    });
  }
};

module.exports = {
  createEnquiry
};