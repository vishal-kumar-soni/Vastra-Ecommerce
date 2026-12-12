import razorpay from "../Config/razorpay.config.js";
import { validateWebhookSignature } from 'razorpay/dist/utils/razorpay-utils.js';


const createOrder = async (req, res) => {
    try {
        const options = {
            amount: req.body.amount * 100,
            currency: "INR",
            receipt: `Receipt_${Date.now()}`
        }

        const order = await razorpay.orders.create(options);
        res.json(order);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            err: error.message
        })
    }
}

const verifyPayment = async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
        const secret = process.env.RAZORPAY_KEY_SECRET;
        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const isValidSignature = validateWebhookSignature(body, razorpay_signature, secret);

        if (isValidSignature) {
            res.status(200).json({
                success: true,
                message: "Payment verified successfully"
            })
        } else {
            res.status(400).json({
                success: false,
                message: "Payment verification failed"
            })
        }

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Interval server error",
            err: error.message
        })
    }
}

export {createOrder, verifyPayment}