
const express = require('express');

const router = express.Router();

const {
  createCustomer,
  getAllCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer
} = require('../controllers/customerController');

// Create Customer
router.post('/', createCustomer);

// Get All Customers
router.get('/', getAllCustomers);

// Get Customer By ID
router.get('/:id', getCustomerById);

// Update Customer
router.put('/:id', updateCustomer);

// Delete Customer
router.delete('/:id', deleteCustomer);

module.exports = router;