import User from "../../models/User.js";

async function CheckUserIsExists(req, res, next) {
  try {
    let { email } = req.body;
    let targetUser = await User.findOne({ email });

    if (targetUser)
      return res.status(403).json({ message: "This Email Already Exists" });
    return next();
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal Server Error Please Try Again" });
  }
}

export default CheckUserIsExists;
