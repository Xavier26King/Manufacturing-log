import mongoose from "mongoose";

export const ManpowerSchema = mongoose.Schema({
  roleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Roles",
    required: Boolean
  },
  name: {
    type: String,
    required: Boolean
  },
  image: {
    type: String,
    required: Boolean
  },
  deptId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "departments",
    required: Boolean
  },
  shiftId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Shift",
    required: Boolean
  }
});

export const Manpower = mongoose.model("Manpower", ManpowerSchema);
