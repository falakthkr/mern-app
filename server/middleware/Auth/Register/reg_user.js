import User from "../../../models/User.js";
import sendOtpEmail from "../../../utils/emailSendOtp.js";
import { generateOTP } from "../../../utils/generateOTP.js";

async function reg_user(req, res, next) {
  try {
    let { firstName, lastName, email, password } = req.body;
    let addedUser = new User({ firstName, lastName, email, password });

    req.user = {
      id: addedUser._id,
      firstName,
      lastName,
      email,
      role: addedUser.role,
    } = addedUser;

    // generate otp code
    const otp = generateOTP();
    addedUser.otp = otp;
    addedUser.otpExpiry = Date.now() + 10 * 60 * 1000; // OTP valid for 10 minutes
    await addedUser.save();

    await sendOtpEmail(email, otp); // Assuming you have a function to send the OTP email

    return res
      .status(201)
      .json({ message: "The User has been Seccessfully Registered" });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "An Error Occured While Log the User at The DATABASE" });
  }
}

export default reg_user;
