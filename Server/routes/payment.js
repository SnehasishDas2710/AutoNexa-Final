const router = require('express').Router();
const Razorpay = require('razorpay');
const crypto = require('crypto');
const car = require('../models/Car');
require('dotenv').config();

const razorpayInstance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

router.post('/create-order', (req, res) => {
  const { amount } = req.body;
  const options = {
    amount: amount,
    currency: "INR",
    receipt: `receipt_order_${new Date().getTime()}`,
  };

  razorpayInstance.orders.create(options, (err, order) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(order);
  });
});

router.post('/verify-payment', async (req, res) => {
    const { order_id, payment_id, signature, carId } = req.body;
    const generated_signature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
        .update(order_id + "|" + payment_id)
        .digest('hex');

    if (generated_signature === signature) {
        try {
            await Car.findByIdAndUpdate(carId, {
                status: 'sold',
                soldTo: req.session.user.id,
                saleDate: new Date(),
            });
            res.json({ success: true, message: "Payment verified and car status updated." });
        } catch (err) {
            res.json({ success: false, message: "Payment verified but failed to update car status." });
        }
    } else {
        res.json({ success: false, message: "Payment verification failed." });
    }
});

module.exports = router;