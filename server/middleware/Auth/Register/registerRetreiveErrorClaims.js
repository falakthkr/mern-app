import { validationResult } from "express-validator";

function registerRetreiveErrorClaims(req, res, next) {
  try {
    let errors = validationResult(req);
    if (!errors.isEmpty())
      return res
        .status(401)
        .json({ message: "Validation failed", errors: errors.array() });
    next();
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

export default registerRetreiveErrorClaims;
