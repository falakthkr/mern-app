import { rateLimit } from "express-rate-limit";

const makeAuthLimiter = (limit) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
      message: "Too many attempts. Please try again later.",
    },
  });

export const loginLimiter = makeAuthLimiter(10);
export const registerLimiter = makeAuthLimiter(5);
export const verifyOtpLimiter = makeAuthLimiter(10);
