
const express = require('express');
const crypto = require('crypto');
const Razorpay = require('razorpay');

const router = express.Router();

// =============================================
// RAZORPAY CONFIGURATION
// =============================================

if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  console.error('Razorpay API keys are missing from environment variables.');
}

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// =============================================
// SERVER-SIDE LAB PRICES
// Amounts are in INR
// =============================================

const LAB_PRICES = {
  'central-materials-lab': 350,
  'orange-city-geotechnics': 910,
  'buildsure-testing-centre': 450,
  'deccan-geo-materials': 730
};

// =============================================
// CREATE RAZORPAY ORDER
// POST /api/payments/create-order
// =============================================

router.post('/create-order', async (req, res) => {
  try {
    const { labId, quantity, testName } = req.body;

    if (
      !labId ||
      typeof testName !== 'string' ||
      !testName.trim() ||
      !Number.isInteger(Number(quantity))
    ) {
      return res.status(400).json({
        success: false,
        message: 'Lab, test and valid quantity are required.'
      });
    }

    const count = Number(quantity);

    if (count < 1 || count > 1000) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be between 1 and 1000.'
      });
    }

    const unitPrice = LAB_PRICES[labId];

    if (!unitPrice) {
      return res.status(400).json({
        success: false,
        message: 'Invalid laboratory selection.'
      });
    }

    const amountInPaise = Math.round(unitPrice * count * 100);

    if (!Number.isSafeInteger(amountInPaise) || amountInPaise < 100) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment amount.'
      });
    }

    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: 'INR',
      receipt: `pnt_${Date.now()}`,
      notes: {
        labId: String(labId),
        testName: testName.trim().slice(0, 200),
        quantity: String(count)
      }
    });

    return res.status(201).json({
      success: true,
      keyId: process.env.RAZORPAY_KEY_ID,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency
    });

  } catch (error) {
    console.error('Razorpay order creation error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to create payment order. Please try again.'
    });
  }
});

// =============================================
// VERIFY RAZORPAY PAYMENT
// POST /api/payments/verify
// =============================================

router.post('/verify', async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        verified: false,
        message: 'Payment verification details are missing.'
      });
    }

    const generatedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const expected = Buffer.from(generatedSignature, 'hex');
    const received = Buffer.from(razorpay_signature, 'hex');

    if (
      expected.length !== received.length ||
      !crypto.timingSafeEqual(expected, received)
    ) {
      return res.status(400).json({
        success: false,
        verified: false,
        message: 'Invalid payment signature.'
      });
    }

    const payment = await razorpay.payments.fetch(
      razorpay_payment_id
    );

    if (
      payment.order_id !== razorpay_order_id ||
      payment.status !== 'captured'
    ) {
      return res.status(400).json({
        success: false,
        verified: false,
        message: 'Payment has not been successfully captured.'
      });
    }

    return res.status(200).json({
      success: true,
      verified: true,
      paymentId: payment.id,
      orderId: payment.order_id,
      amount: payment.amount,
      currency: payment.currency,
      message: 'Payment verified successfully.'
    });

  } catch (error) {
    console.error('Razorpay verification error:', error);

    return res.status(500).json({
      success: false,
      verified: false,
      message: 'Payment verification failed. Please contact support.'
    });
  }
});

// =============================================
// EXPORT ROUTER
// =============================================

module.exports = router;
