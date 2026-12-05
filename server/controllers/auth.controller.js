import User from "../models/User.js";
import sendOtpEmail from "../utils/emailSendOtp.js";
import { generateOTP } from "../utils/generateOTP.js";

export async function RegisterController(req, res, next) {
  try {
    let { user } = req;
    const token = generateToken(user._id);
    return res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Server error" });
  }
}

// resend OTP
export async function resendOtp(req, res, next) {
  try {
    const email = req.body.email?.trim().toLowerCase();

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.isVerified) {
      return res.status(400).json({ message: "Account is already verified" });
    }

        // generate new otp code
        const otp = generateOTP();
        user.otp = otp;
        user.otpExpiry = Date.now() + 10 * 60 * 1000; // OTP valid for 10 minutes
        await user.save();

        await sendOtpEmail(email, otp);
        return res.status(200).json({ message: "OTP sent successfully" });
      } catch (error) {
        console.error("Resend OTP error:", error);
        res.status(500).json({ message: "Server error" });
      }
    }
