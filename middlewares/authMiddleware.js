// import jwt from "jsonwebtoken";
// import User from "../model/master table/users.js";
// import ErrorController from "../controllers/errors/errorController.js";

// const blacklistedTokens = new Map(); // Store tokens and their expiry times

// // Middleware to authenticate and populate req.user
// export const authenticate = async (req, res, next) => {
//   const token = req.headers.authorization?.split(" ")[1];

//   if (!token) {
//     return res.status(401).json({ message: "Authorization token is missing" });
//   }

//   try {
//     // Check if the token is blacklisted
//     if (blacklistedTokens.has(token)) {
//       return res.status(401).json({
//         message: "Token has been invalidated. Please log in again."
//       });
//     }

//     // Verify the JWT token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET); // Ensure JWT_SECRET is set in your .env file
//     const user = await User.findById(decoded.id); // Find user by ID from decoded JWT payload

//     if (!user) {
//       ErrorController.throwNotFoundError("User not found");
//     }

//     // Attach the user to req.user
//     req.user = user;
//     next();
//   } catch (error) {
//     next(error);
//   }
// };

// // Middleware to add tokens to blacklist (optional)
// export const blacklistToken = (token, expiry) => {
//   blacklistedTokens.set(token, expiry);

//   // Clean up expired tokens (optional)
//   const now = Math.floor(Date.now() / 1000);
//   for (const [t, exp] of blacklistedTokens.entries()) {
//     if (exp < now) {
//       blacklistedTokens.delete(t);
//     }
//   }
// };

// In your authMiddleware.js file

import jwt from "jsonwebtoken";
import User from "../model/master table/users.js";
import ErrorController from "../controllers/errors/errorController.js";

const blacklistedTokens = new Map(); // Store tokens and their expiry times

export const authenticate = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return ErrorController.throwUnauthorizedError(
      "Authorization token is missing"
    );
  }

  try {
    // Check if the token is blacklisted
    if (blacklistedTokens.has(token)) {
      return ErrorController.throwUnauthorizedError(
        "Token has been invalidated. Please log in again."
      );
    }

    // Verify the JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded Token:", decoded); // Check if roles are included

    // Fetch the user from the database
    const user = await User.findById(decoded.id)
      .populate("roles")
      .select("-password"); // Exclude password for security

    // Check if user's roles are available
    console.log("User Roles:", user.roles); // Ensure roles are populated correctly

    if (!user) {
      return ErrorController.throwUnauthorizedError(
        "User not found. Please log in again."
      );
    }

    // Attach the user to req.user
    req.user = user;

    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return ErrorController.throwTokenExpiredError();
    }
    if (error.name === "JsonWebTokenError") {
      return ErrorController.throwInvalidTokenError();
    }
    next(error);
  }
};

// Utility function to blacklist a token (optional)
export const blacklistToken = (token, expiry) => {
  blacklistedTokens.set(token, expiry);

  // Periodically clean up expired tokens (optional)
  setImmediate(() => {
    const now = Math.floor(Date.now() / 1000);
    for (const [t, exp] of blacklistedTokens.entries()) {
      if (exp < now) {
        blacklistedTokens.delete(t);
      }
    }
  });
};
