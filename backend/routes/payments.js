const express = require("express")
const axios = require("axios")
const Payment = require("../models/Payment")
const Course = require("../models/Course")
const User = require("../models/User")
const { auth } = require("../middleware/auth")

const router = express.Router()

// Initiate Paymob payment
router.post("/paymob/initiate", auth, async (req, res) => {
  try {
    const { courseId } = req.body

    const course = await Course.findById(courseId)
    if (!course) {
      return res.status(404).json({ message: "Course not found" })
    }

    // Create payment record
    const payment = new Payment({
      user: req.user.id,
      course: courseId,
      amount: course.price,
      paymentMethod: "paymob",
      status: "pending",
    })

    await payment.save()

    // Call Paymob API to get auth token
    const authResponse = await axios.post("https://accept.paymob.com/api/auth/tokens", {
      api_key: process.env.PAYMOB_API_KEY,
    })

    const token = authResponse.data.token

    // Create order
    const orderResponse = await axios.post("https://accept.paymob.com/api/ecommerce/orders", {
      auth_token: token,
      delivery_needed: false,
      amount_cents: course.price * 100,
      currency: "EGP",
      items: [
        {
          name: course.title,
          amount_cents: course.price * 100,
          quantity: 1,
        },
      ],
    })

    const orderId = orderResponse.data.id
    payment.paymobOrderId = orderId
    await payment.save()

    // Get payment key
    const paymentKeyResponse = await axios.post("https://accept.paymob.com/api/acceptance/payment_keys", {
      auth_token: token,
      amount_cents: course.price * 100,
      expiration: 3600,
      order_id: orderId,
      billing_data: {
        apartment: "NA",
        email: req.user.email,
        floor: "NA",
        first_name: req.user.name,
        street: "NA",
        postal_code: "NA",
        city: "NA",
        country: "EG",
        last_name: "NA",
        phone_number: req.user.phone || "NA",
      },
      currency: "EGP",
      integration_id: process.env.PAYMOB_INTEGRATION_ID,
    })

    const paymentKey = paymentKeyResponse.data.token

    res.json({
      paymentKey,
      iframeId: process.env.PAYMOB_IFRAME_ID,
      paymentId: payment._id,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Verify payment
router.post("/paymob/verify", async (req, res) => {
  try {
    const { transactionId, paymentId } = req.body

    const payment = await Payment.findById(paymentId)
    if (!payment) {
      return res.status(404).json({ message: "Payment not found" })
    }

    // Verify with Paymob
    const authResponse = await axios.post("https://accept.paymob.com/api/auth/tokens", {
      api_key: process.env.PAYMOB_API_KEY,
    })

    const token = authResponse.data.token

    const verifyResponse = await axios.get(`https://accept.paymob.com/api/acceptance/transactions/${transactionId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })

    if (verifyResponse.data.success) {
      payment.status = "completed"
      payment.paymobTransactionId = transactionId
      await payment.save()

      // Enroll user in course
      const user = await User.findById(payment.user)
      const course = await Course.findById(payment.course)

      if (!user.enrolledCourses.includes(payment.course)) {
        user.enrolledCourses.push(payment.course)
        await user.save()
      }

      if (!course.students.includes(payment.user)) {
        course.students.push(payment.user)
        await course.save()
      }

      res.json({ success: true, message: "Payment verified" })
    } else {
      payment.status = "failed"
      await payment.save()
      res.status(400).json({ success: false, message: "Payment verification failed" })
    }
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
