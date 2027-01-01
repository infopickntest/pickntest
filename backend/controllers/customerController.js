

// =============================================
// CREATE CUSTOMER
// =============================================

const createCustomer = async (req, res) => {
  try {
    const {
      fullName,
      email,
      mobile,
      city
    } = req.body;

    const customer = await Customer.create({
      fullName,
      email,
      mobile,
      city
    });

    return res.status(201).json({
      success: true,
      message: 'Customer created successfully',
      data: customer
    });

  } catch (error) {

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Customer already exists'
      });
    }

    console.error('Create Customer Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to create customer'
    });
  }
};

// =============================================
// GET ALL CUSTOMERS
// =============================================

const getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find()
      .select('-passwordHash')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: customers.length,
      data: customers
    });

  } catch (error) {
    console.error('Get Customers Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to fetch customers'
    });
  }
};

// =============================================
// GET CUSTOMER BY ID
// =============================================

const getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id)
      .select('-passwordHash');

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    return res.status(200).json({
      success: true,
      data: customer
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: 'Invalid customer ID'
    });
  }
};

// =============================================
// UPDATE CUSTOMER
// =============================================

const updateCustomer = async (req, res) => {
  try {
    const allowedFields = [
      'fullName',
      'email',
      'mobile',
      'city'
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    ).select('-passwordHash');

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Customer updated successfully',
      data: customer
    });

  } catch (error) {

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Unable to update customer'
    });
  }
};

// =============================================
// DELETE CUSTOMER
// =============================================

const deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndDelete(
      req.params.id
    );

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Customer deleted successfully'
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to delete customer'
    });
  }
};

// =============================================
// EXPORT FUNCTIONS
// =============================================

module.exports = {
  createCustomer,
  getAllCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer
};
