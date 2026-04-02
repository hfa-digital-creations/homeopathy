import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
{
  name: {
    type: String,
    required: true
  },

  phoneNumber: {
    type: String,
    required: true
  },

  healthProblem: {
    type: String,
    required: true
  },

  preferredDate: {
    type: Date,
    required: true
  },

  status: {
    type: String,
    enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
    default: "Pending"
  },

  address: String,
  state: String,
  country: String,

  gender: {
    type: String,
    enum: ["Male","Female","Other"]
  },

  age: Number

},
{ timestamps:true }
);

export default mongoose.models.Patient ||
mongoose.model("Patient",patientSchema);