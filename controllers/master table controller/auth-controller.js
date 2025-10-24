import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../../model/master table/users.js";
import ErrorController from "../errors/errorController.js";

const blacklistedTokens = new Map(); // Store tokens and their expiry times

export const logout = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return ErrorController.throwBadRequestError(
        "No token provided for logout."
      );
    }

    // Decode the token to get expiration time
    const decoded = jwt.decode(token);

    if (!decoded || !decoded.exp) {
      return ErrorController.throwBadRequestError("Invalid token.");
    }

    // Add token to blacklist
    blacklistedTokens.set(token, decoded.exp);

    res.status(200).json({ message: "Logged out successfully." });
  } catch (error) {
    next(error);
  }
};

// Middleware to check for blacklisted tokens
export const checkBlacklist = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (blacklistedTokens.has(token)) {
    return ErrorController.throwUnauthorizedError(
      "Token has been invalidated. Please log in again."
    );
  }

  next();
};

export const login = async (req, res) => {
  const { phone_number, password } = req.body;

  try {
    // Validate input
    if (!phone_number || !password) {
      return ErrorController.throwBadRequestError(
        "Phone number and password are required"
      );
    }

    // Find the user by phone number
    const user = await User.findOne({ phone_number }).populate(
      "roles",
      "roleName"
    );

    if (!user) {
      return ErrorController.throwUnauthorizedError("Invalid credentials");
    }

    // Check if user password is available
    if (!user.password) {
      return ErrorController.throwInternalServerError(
        "User password is not available in the database"
      );
    }

    // Check if password is correct
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return ErrorController.throwUnauthorizedError("Invalid credentials");
    }

    // Check if JWT_SECRET is defined
    if (!process.env.JWT_SECRET) {
      return ErrorController.throwInternalServerError(
        "JWT_SECRET is not defined"
      );
    }

    const role = user.roles[0]?.roleName; // Access roleName from the populated roles array

    if (!role) {
      return ErrorController.throwUnauthorizedError("User role is not defined");
    }

    // Generate the token with role
    const token = jwt.sign(
      { id: user._id, role: role }, // Include role in the token payload
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      status: "success",
      message: "Login successful",
      token: token,
      user: {
        id: user._id,
        phone_number: user.phone_number,
        roles: user.roles, // Include roles in response
        name: user.name || user.username // Include name if available
      }
    });
  } catch (error) {
    console.error(error); // Log the error for debugging
    next(error);
  }
};
