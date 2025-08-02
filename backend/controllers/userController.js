import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import { User } from "../models/user.model.js";



// POST /api/register
const userRegister = async (req, res) => {
  try {
    
    const { name, email, phone } = req.body;
    // console.log("name",{ name, email, phone });

    if (!name || !email || !phone) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // check if user already exists
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: "User already registered" });
    }

    // generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000);
    const otp_expiry = Date.now() + 5 * 60 * 1000; // 5 mins

    // create encrypted token with user data
    const tempToken = jwt.sign(
      { name, email, phone, otp, otp_expiry },
      process.env.JWT_SECRET,
      { expiresIn: "5m" } // token auto-expiry in 5 minutes
    );

    // send OTP via email
    // const transporter = nodemailer.createTransport({
    //   service: "gmail",
    //   auth: {
    //     user: "your_email@gmail.com",
    //     pass: "your_app_password"
    //   }
    // });

    // await transporter.sendMail({
    //   from: '"Your App" <your_email@gmail.com>',
    //   to: email,
    //   subject: "OTP Verification",
    //   text: `Your OTP is ${otp}. It expires in 5 minutes.`
    // });
    console.log("token",tempToken)
    return res.status(200).json({
      success: true,
      message: "OTP sent successfully",
      otp: otp,
      tempToken // Send token to client
    });

  } catch (error) {
    console.error("Error sending OTP:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};


const verifyOtp = async (req, res) => {
  try {
    const {  otp } = req.body;

    if (!otp) {
      return res.status(400).json({ success: false, message: "OTP and token required" });
    }

    // decrypt token
      const payload = req.user;
      console.log("payload:",{payload});

    const { name, email, phone, otp: storedOtp, otp_expiry } = payload;

    if (parseInt(otp) !== storedOtp) {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }

    if (Date.now() > otp_expiry) {
      return res.status(400).json({ success: false, message: "OTP expired" });
    }

    // Save verified user
    const user = new User({
      userId: 123,
      name,
      email,
      phone,
      otp_verified: true,
      otp: null,
      otp_expiry: null
    });

    console.log("user:",user);

    await user.save();

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      userId: user.userId
    });

  } catch (error) {
    console.error("Verify OTP Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const test = async (req, res) =>{
  console.log("hello")
}
export { userRegister, verifyOtp ,test};
