const nodemailer = require("nodemailer")
const dotenv = require("dotenv")
dotenv.config()
const transporter = nodemailer.createTransport({
  service: "Gmail",
  port: 465,
  secure: true, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS,
  },
});

const sendOtpMail = async (to,otp) => {
    await transporter.sendMail({
        from: process.env.EMAIL,
        to,
        subject:"Reset your Password",
        html:`<p>Your OTP for password reset is <b>${otp}</b>. It expires in 5 minutes.</p>`
    })
}

const sendDeliveryOtpMail = async (user,otp) => {
    await transporter.sendMail({
        from: process.env.EMAIL,
        to:user.email,
        subject:"Delivery OTP",
        html:`<p>Your OTP for Delivery is <b>${otp}</b>. It expires in 5 minutes.</p>`
    })
}
module.exports = {sendOtpMail,sendDeliveryOtpMail}