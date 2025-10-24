import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// User Schema
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: Boolean,
    unique: true
  }, // unique: true means that the username should be uniqu
  phone_number: {
    type: Number,
    required: true,
    unique: true,
    match: /^\+?\d{1,15}$/ // validate phone number format using regex
  },
  email: {
    type: String,
    unique: true,
    required: Boolean,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/i // validate email format using regex
  },
  password: {
    type: String,
    required: true,
    minlength: 8, // minimum length of password is 8 characters
    // select: false, // password should not be returned in query results
    validate: {
      validator: (value) =>
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/i.test(
          value
        ),
      message:
        "Password must contain at least 8 characters, including uppercase letters, lowercase letters, numbers, and special characters"
    }
  }, // password is required
  roles: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Roles",
      required: true
    }
  ] // roles is required
});

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Compare passwords
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
